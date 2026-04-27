/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONFIG, MENU_DATA } from './data';
import { db } from './firebase';
import { collection, getDocs, doc, setDoc, getDoc, addDoc, onSnapshot } from 'firebase/firestore';

interface CartItem {
    prodId: string;
    optId: string;
    name: string;
    optName: string;
    price: number;
    qty: number;
}

export default function ClientApp() {
    const [cart, setCart] = useState<Record<string, CartItem>>({});
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [promoVisible, setPromoVisible] = useState(false);
    const [promoText, setPromoText] = useState("Atenção: Trabalhamos APENAS com retirada no local. Não realizamos entregas nem temos consumo no salão.");
    
    const [menuData, setMenuData] = useState<any[]>([]);
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [activeCategory, setActiveCategory] = useState('');
    const [modalImage, setModalImage] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const [selectedFlavors, setSelectedFlavors] = useState<Record<string, string>>({});
    const [selectedSugar, setSelectedSugar] = useState<Record<string, string>>({});
    const [selectedIce, setSelectedIce] = useState<Record<string, string>>({});

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoadingData(true);
            try {
                const snap = await getDocs(collection(db, 'products'));
                const products = snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
                
                if (products.length === 0) {
                    setMenuData(MENU_DATA);
                    if (MENU_DATA.length > 0) setActiveCategory(MENU_DATA[0].id);
                } else {
                    // Group by category
                    const groups: Record<string, any[]> = {};
                    products.forEach(p => {
                        const cat = p.category || "Outros";
                        if (!groups[cat]) groups[cat] = [];
                        
                        // Fallback for options array if the product lacks one
                        if (!p.options || p.options.length === 0) {
                            p.options = [{ id: 'opt-unico', name: 'Unidade', price: parseFloat(p.price || 0) }];
                        }
                        
                        groups[cat].push(p);
                    });
                    
                    const data = Object.keys(groups).map((catName, idx) => ({
                        id: `cat-${idx}`,
                        title: catName,
                        icon: 'fa-solid fa-utensils',
                        items: groups[catName]
                    }));
                    
                    setMenuData(data);
                    if (data.length > 0) setActiveCategory(data[0].id);
                }
            } catch(e) { 
                console.error("Error fetching products", e); 
                // Enable offline fallback support by using local data on crash
                setMenuData(MENU_DATA);
                if (MENU_DATA.length > 0) setActiveCategory(MENU_DATA[0].id);
            }
            finally {
                setIsLoadingData(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredMenu = searchQuery.trim() === '' ? menuData : menuData.map(category => {
        const filteredItems = category.items.filter(item => {
            if (item.isDivider) return true;
            const matchesName = item.name?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDesc = item.desc?.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesName || matchesDesc;
        });
        
        const finalItems = [];
        for (let i = 0; i < filteredItems.length; i++) {
            if (filteredItems[i].isDivider) {
                let hasItemAfter = false;
                for (let j = i + 1; j < filteredItems.length; j++) {
                    if (!filteredItems[j].isDivider) {
                        hasItemAfter = true;
                        break;
                    }
                }
                if (hasItemAfter) {
                    finalItems.push(filteredItems[i]);
                }
            } else {
                finalItems.push(filteredItems[i]);
            }
        }
        
        return {
            ...category,
            items: finalItems
        };
    }).filter(category => category.items.length > 0);

    // Form state
    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [obs, setObs] = useState('');

    useEffect(() => {
        const unsub = onSnapshot(doc(db, 'settings', 'banner'), (snap) => {
            if (snap.exists()) {
                const data = snap.data();
                if (data.isActive && data.text) {
                    setPromoText(data.text);
                    setPromoVisible(true);
                } else {
                    setPromoVisible(false);
                }
            }
        });
        return () => unsub();
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveCategory(entry.target.id);
                }
            });
        }, { root: null, rootMargin: '-140px 0px -60% 0px', threshold: 0 });

        document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

    const formatCurrency = (value: number) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const toggleItemInCart = (prodId: string, optId: string, prodName: string, optName: string, price: number, flavor?: string, sugar?: string, ice?: string) => {
        let key = `${prodId}-${optId}`;
        if (flavor) key += `-${flavor}`;
        if (sugar) key += `-${sugar}`;
        if (ice) key += `-${ice}`;
        
        setCart(prev => {
            const newCart = { ...prev };
            if (newCart[key]) {
                delete newCart[key];
            } else {
                let finalName = prodName;
                if (flavor) finalName += ` - ${flavor}`;
                if (sugar) finalName += ` (${sugar})`;
                if (ice) finalName += ` (${ice})`;

                newCart[key] = {
                    prodId, optId,
                    name: finalName,
                    optName: optName,
                    price: price,
                    qty: 1
                };
            }
            return newCart;
        });
    };

    const updateQty = (key: string, change: number) => {
        setCart(prev => {
            const newCart = { ...prev };
            if (newCart[key]) {
                newCart[key].qty += change;
                if (newCart[key].qty <= 0) {
                    delete newCart[key];
                }
            }
            return newCart;
        });
    };

    const removeItem = (key: string) => {
        setCart(prev => {
            const newCart = { ...prev };
            delete newCart[key];
            return newCart;
        });
    };

    const cartValues = Object.values(cart) as CartItem[];
    const totalQty = cartValues.reduce((acc, item) => acc + item.qty, 0);
    const totalValue = cartValues.reduce((acc, item) => acc + (item.qty * item.price), 0);

    const isFormValid = Object.keys(cart).length > 0 && nome.trim() !== '' && telefone.length >= 14;

    const generateWhatsAppOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        
        let itemsString = "";
        cartValues.forEach(item => {
            const subtotal = item.qty * item.price;
            const variation = item.optName !== 'Unidade' && item.optName !== 'Porção Única' ? ` (${item.optName})` : '';
            itemsString += `• ${item.name}${variation} Qtd. ${item.qty} ..... ${formatCurrency(subtotal)}\n`;
        });

        // Save order to Firebase
        try {
            await addDoc(collection(db, 'orders'), {
                customerName: nome,
                customerPhone: telefone.replace(/\D/g, ''),
                status: 'Pendente',
                totalValue: totalValue,
                items: cartValues,
                obs: obs || '',
                createdAt: Date.now()
            });
        } catch(err) {
            console.error("Erro ao salvar o pedido", err);
        }

        let msg = `🐟 *PEDIDO - ${CONFIG.NOME_EMPRESA.toUpperCase()}*\n\n`;
        msg += `👤 *Cliente:* ${nome}\n`;
        msg += `🥡 *Tipo:* Retirada\n\n`;
        msg += `🛒 *Itens do pedido:*\n${itemsString}`;
        msg += `━━━━━━━━━━━━━━━━━━━━\n`;
        msg += `💰 *TOTAL: ${formatCurrency(totalValue)}*\n`;
        msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;

        msg += `📝 *Observações:* ${obs || "Nenhuma"}\n\n`;
        msg += `_Pedido realizado pelo cardápio online_ 🎣`;

        const encodedMsg = encodeURIComponent(msg);
        const waLink = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodedMsg}`;
        
        window.open(waLink, '_blank');
    };

    return (
        <>
            {/* Toast */}
            <div id="promo-toast" className={`promo-toast ${promoVisible ? 'show' : ''}`}>
                <div className="promo-toast-icon">
                    <i className="fa-solid fa-bullhorn"></i>
                </div>
                <div className="promo-toast-content">
                    <h4 className="promo-toast-title">Aviso Importante</h4>
                    <p className="promo-toast-text">{promoText}</p>
                </div>
                <button className="promo-toast-close" onClick={() => setPromoVisible(false)} aria-label="Fechar">
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>

            {/* Header */}
            <nav className="fixed-top main-header d-flex align-items-center px-3 justify-content-between">
                <div className="d-flex align-items-center gap-2">
                    <h1 className="brand-name title-font" id="header-brand-name">
                        {CONFIG.NOME_EMPRESA.toUpperCase()}
                        <i 
                            className="fa-solid fa-lock ms-2" 
                            style={{ fontSize: '0.6em', cursor: 'pointer', opacity: 0.3, transition: 'opacity 0.2s', padding: '5px' }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '0.3'}
                            onClick={() => window.location.hash = '#/admin'}
                            title="Acesso Administrativo"
                        ></i>
                    </h1>
                </div>
                <button className="btn-cart-premium position-relative" type="button" onClick={() => setIsCartOpen(true)}>
                    <i className="fa-solid fa-cart-shopping"></i>
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill cart-badge" id="cart-badge-count">
                        {totalQty}
                    </span>
                </button>
            </nav>

            {/* Hero */}
            <header className="hero-section" id="hero-bg" style={{ backgroundImage: `url('${CONFIG.IMAGEM_CAPA_URL}')` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <div className="hero-badges">
                        <div className="hero-badge premium">
                            <i className="fa-solid fa-award"></i>
                            <span>16 Anos de Tradição</span>
                        </div>
                        <div className="hero-badge">
                            <i className="fa-regular fa-clock"></i>
                            <span>Qua a Dom • 18:30 às 22:30</span>
                        </div>
                    </div>

                    <h2 className="hero-title title-font" id="hero-title">{CONFIG.NOME_EMPRESA}</h2>
                    <p className="lead mb-4" id="hero-slogan" style={{ color: '#E5E7EB', fontWeight: 400 }}>{CONFIG.SLOGAN}</p>
                    <button 
                        type="button"
                        className="btn btn-cta"
                        onClick={(e) => {
                            e.preventDefault();
                            const doc = document.getElementById('cardapio');
                            if (doc) doc.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Ver Cardápio <i className="bi bi-chevron-down ms-1"></i>
                    </button>
                </div>
            </header>

            {/* Sticky Nav Container */}
            <div className="sticky-nav-container" style={{ position: 'sticky', top: 'var(--header-height)', zIndex: 1030, backgroundColor: 'var(--branco)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                {/* Search Bar */}
                <div className={`search-container px-3 pt-3 pb-2 ${isSearchVisible ? 'd-block' : 'd-none d-md-block'}`}>
                    <div className="input-group">
                        <span className="input-group-text bg-light border-end-0"><i className="fa-solid fa-magnifying-glass text-muted"></i></span>
                        <input 
                            id="search-input"
                            type="text" 
                            className={`form-control bg-light border-start-0 ps-0 ${searchQuery ? 'border-end-0' : ''}`}
                            placeholder="Buscar no cardápio..." 
                            value={searchQuery} 
                            onChange={(e) => setSearchQuery(e.target.value)} 
                        />
                        {searchQuery && (
                            <button className="btn btn-light border border-start-0" type="button" onClick={() => setSearchQuery('')}>
                                <i className="fa-solid fa-xmark text-muted"></i>
                            </button>
                        )}
                    </div>
                </div>

                {/* Category Nav */}
                <nav className="category-nav px-3 pb-2" id="category-nav" style={{ position: 'static', boxShadow: 'none' }}>
                    {filteredMenu.map(category => (
                        <button 
                            type="button"
                            key={category.id}
                            className={`category-pill ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                setActiveCategory(category.id);
                                document.getElementById(category.id)?.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'center' });
                            }}
                        >
                            <i className={`${category.icon} me-1`} style={{ opacity: 0.85 }}></i> {category.title}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Menu */}
            <main className="container py-4" id="cardapio">
                {isLoadingData && (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Carregando...</span>
                        </div>
                        <p className="mt-3">Carregando cardápio...</p>
                    </div>
                )}
                {!isLoadingData && filteredMenu.map(category => (
                    <section key={category.id} id={category.id} className="menu-section">
                        <h3 className="category-header title-font">
                            <i className={`${category.icon} me-2`} style={{ color: 'var(--cor-primaria)' }}></i>{category.title}
                        </h3>
                        <div className="row g-3">
                            {category.items.map((item, idx) => {
                                if (item.isDivider) {
                                    return (
                                        <div key={`div-${idx}`} className="col-12 mt-4 mb-2">
                                            <h5 className="text-secondary border-bottom pb-2 title-font">
                                                <i className="fa-solid fa-star me-2" style={{ color: 'var(--cor-primaria)' }}></i>{item.title}
                                            </h5>
                                        </div>
                                    );
                                }

                                if (category.id === 'cat-kids' || item.name === 'Turbine suas Fritas com Cheddar e Bacon') {
                                    let iconClass = "fa-solid fa-utensils";
                                    if (item.name === 'Turbine suas Fritas com Cheddar e Bacon') iconClass = "fa-solid fa-cheese";

                                    return (
                                        <div key={item.id} className="col-12 col-md-6 col-lg-4">
                                            <div className="product-card-kids">
                                                <div className="kids-main">
                                                    <div className="kids-icon-container">
                                                        <i className={iconClass}></i>
                                                    </div>
                                                    <div className="kids-info">
                                                        <h4 className="kids-title title-font">{item.name}</h4>
                                                        {item.desc && <p className="kids-desc">{item.desc}</p>}
                                                        <div className="kids-options">
                                                            {item.options?.map(opt => {
                                                                const key = `${item.id}-${opt.id}`;
                                                                const isSelected = !!cart[key];
                                                                
                                                                let badgeIcon = '';
                                                                if (opt.badge === 'Mais Pedido') badgeIcon = 'fa-star';
                                                                else if (opt.badge === 'Melhor Custo') badgeIcon = 'fa-tags';
                                                                else if (opt.badge === 'Mais Vantajoso') badgeIcon = 'fa-award';

                                                                return (
                                                                    <div className="option-wrapper" key={opt.id}>
                                                                        <button 
                                                                            className={`w-100 option-btn ${isSelected ? 'selected' : ''}`}
                                                                            onClick={() => toggleItemInCart(item.id!, opt.id, item.name!, opt.name, opt.price)}
                                                                        >
                                                                            <span className="d-flex align-items-center">
                                                                                {opt.name} 
                                                                                {opt.badge && (
                                                                                    <span className="badge-highlight">
                                                                                        <i className={`fa-solid ${badgeIcon}`}></i> {opt.badge}
                                                                                    </span>
                                                                                )}
                                                                            </span>
                                                                            <span className="price-text">{formatCurrency(opt.price)}</span>
                                                                        </button>
                                                                        
                                                                        {isSelected && (
                                                                            <div className="inline-counter d-flex justify-content-between align-items-center">
                                                                                <button 
                                                                                    className={`btn qty-btn ${cart[key].qty === 1 ? 'btn-trash-inline' : ''}`} 
                                                                                    onClick={() => updateQty(key, -1)}
                                                                                >
                                                                                    {cart[key].qty === 1 ? <i className="bi bi-trash-fill"></i> : <i className="bi bi-dash-lg"></i>}
                                                                                </button>
                                                                                <span className="qty-display">{cart[key].qty}</span>
                                                                                <button className="btn qty-btn" onClick={() => updateQty(key, 1)}>
                                                                                    <i className="bi bi-plus-lg"></i>
                                                                                </button>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div key={item.id} className="col-12 col-md-6 col-lg-4">
                                        <div className={`product-card ${category.id === 'cat-bebidas' ? 'product-card-bebida' : ''}`}>
                                            <div className={`product-main ${category.id === 'cat-bebidas' ? 'd-block' : ''}`}>
                                                {category.id !== 'cat-bebidas' && (
                                                    <div className="product-img-container">
                                                        <img 
                                                            src={item.img || 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22150%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23eee%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%20fill%3D%22%23999%22%3ESem%20Imagem%3C%2Ftext%3E%3C%2Fsvg%3E'} 
                                                            alt={item.name} 
                                                            className="product-img" 
                                                            loading="lazy" 
                                                            onClick={() => {
                                                                if (item.img && item.img.startsWith('http')) {
                                                                    setModalImage(item.img);
                                                                }
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                                <div className="product-info">
                                                    <h4 className="product-title">{item.name}</h4>
                                                    {item.desc && <p className="product-desc">{item.desc}</p>}
                                                    
                                                    {category.id === 'cat-bebidas' && (
                                                        (item.options?.some(opt => opt.name.includes('600ml') || opt.name.includes('1 Litro')) || 
                                                        item.name?.toLowerCase().includes('retornável') || 
                                                        item.desc?.toLowerCase().includes('retornável')) &&
                                                        !item.name?.toLowerCase().includes('guaraná antártica')
                                                    ) && (
                                                        <div className="returnable-warning" style={{ color: '#dc3545', fontSize: '0.85rem', fontWeight: 500, marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                                                            <i className="fa-solid fa-triangle-exclamation mt-1"></i>
                                                            <span>Necessário trazer vasilhame (casco) retornável para troca.</span>
                                                        </div>
                                                    )}

                                                    {item.flavors && (
                                                        <div className="mb-3">
                                                            <label className="form-label mb-1" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--cor-texto)' }}>Escolha o sabor:</label>
                                                            <select 
                                                                className="form-select form-select-sm" 
                                                                value={selectedFlavors[item.id!] || item.flavors[0]}
                                                                onChange={(e) => setSelectedFlavors({...selectedFlavors, [item.id!]: e.target.value})}
                                                                style={{ borderColor: 'var(--cor-primaria)', borderRadius: '8px', backgroundColor: '#f8f9fa' }}
                                                            >
                                                                {item.flavors.map(f => <option key={f} value={f}>{f}</option>)}
                                                            </select>
                                                        </div>
                                                    )}

                                                    {(item.hasSugarOption || item.hasIceOption) && (
                                                        <div className="d-flex gap-2 mb-3">
                                                            {item.hasSugarOption && (
                                                                <div className="flex-grow-1">
                                                                    <label className="form-label mb-1" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--cor-texto)' }}>Açúcar:</label>
                                                                    <select 
                                                                        className="form-select form-select-sm" 
                                                                        value={selectedSugar[item.id!] || 'Com açúcar'}
                                                                        onChange={(e) => setSelectedSugar({...selectedSugar, [item.id!]: e.target.value})}
                                                                        style={{ borderColor: 'var(--cor-primaria)', borderRadius: '8px', backgroundColor: '#f8f9fa' }}
                                                                    >
                                                                        <option value="Com açúcar">Com açúcar</option>
                                                                        <option value="Sem açúcar">Sem açúcar</option>
                                                                    </select>
                                                                </div>
                                                            )}
                                                            {item.hasIceOption && (
                                                                <div className="flex-grow-1">
                                                                    <label className="form-label mb-1" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--cor-texto)' }}>Gelo:</label>
                                                                    <select 
                                                                        className="form-select form-select-sm" 
                                                                        value={selectedIce[item.id!] || 'Com gelo'}
                                                                        onChange={(e) => setSelectedIce({...selectedIce, [item.id!]: e.target.value})}
                                                                        style={{ borderColor: 'var(--cor-primaria)', borderRadius: '8px', backgroundColor: '#f8f9fa' }}
                                                                    >
                                                                        <option value="Com gelo">Com gelo</option>
                                                                        <option value="Sem gelo">Sem gelo</option>
                                                                    </select>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="product-options">
                                                        {item.options?.map(opt => {
                                                        const currentFlavor = item.flavors ? (selectedFlavors[item.id!] || item.flavors[0]) : undefined;
                                                        const currentSugar = item.hasSugarOption ? (selectedSugar[item.id!] || 'Com açúcar') : undefined;
                                                        const currentIce = item.hasIceOption ? (selectedIce[item.id!] || 'Com gelo') : undefined;
                                                        
                                                        let key = `${item.id}-${opt.id}`;
                                                        if (currentFlavor) key += `-${currentFlavor}`;
                                                        if (currentSugar) key += `-${currentSugar}`;
                                                        if (currentIce) key += `-${currentIce}`;
                                                        
                                                        const isSelected = !!cart[key];
                                                        
                                                        let badgeIcon = '';
                                                        if (opt.badge === 'Mais Pedido') badgeIcon = 'fa-star';
                                                        else if (opt.badge === 'Melhor Custo') badgeIcon = 'fa-tags';
                                                        else if (opt.badge === 'Mais Vantajoso') badgeIcon = 'fa-award';

                                                        return (
                                                            <div className="option-wrapper" key={opt.id}>
                                                                <button 
                                                                    className={`w-100 option-btn ${isSelected ? 'selected' : ''}`}
                                                                    onClick={() => toggleItemInCart(item.id!, opt.id, item.name!, opt.name, opt.price, currentFlavor, currentSugar, currentIce)}
                                                                >
                                                                    <span className="d-flex align-items-center">
                                                                        {opt.name} 
                                                                        {opt.badge && (
                                                                            <span className="badge-highlight">
                                                                                <i className={`fa-solid ${badgeIcon}`}></i> {opt.badge}
                                                                            </span>
                                                                        )}
                                                                    </span>
                                                                    <span className="price-text">{formatCurrency(opt.price)}</span>
                                                                </button>
                                                                
                                                                {isSelected && (
                                                                    <div className="inline-counter d-flex justify-content-between align-items-center">
                                                                        <button 
                                                                            className={`btn qty-btn ${cart[key].qty === 1 ? 'btn-trash-inline' : ''}`} 
                                                                            onClick={() => updateQty(key, -1)}
                                                                        >
                                                                            {cart[key].qty === 1 ? <i className="bi bi-trash-fill"></i> : <i className="bi bi-dash-lg"></i>}
                                                                        </button>
                                                                        <span className="qty-display">{cart[key].qty}</span>
                                                                        <button className="btn qty-btn" onClick={() => updateQty(key, 1)}>
                                                                            <i className="bi bi-plus-lg"></i>
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </main>

            {/* Footer */}
            <footer>
                <h4 className="title-font mb-4">{CONFIG.NOME_EMPRESA}</h4>
                <p className="footer-text"><i className="fa-solid fa-location-dot me-2" style={{ color: 'var(--cor-primaria)' }}></i><span>{CONFIG.ENDERECO}</span></p>
                <p className="footer-text"><i className="fa-solid fa-clock me-2" style={{ color: 'var(--cor-primaria)' }}></i><span>{CONFIG.HORARIO}</span></p>
                <p className="footer-text"><i className="fa-brands fa-whatsapp me-2" style={{ color: 'var(--cor-primaria)' }}></i><span>{CONFIG.TELEFONE_EXIBICAO}</span></p>
                <a href="https://www.instagram.com/sabor_do_pescado/" target="_blank" rel="noreferrer" className="text-white text-decoration-none mt-3 d-inline-block" style={{ fontWeight: 500 }}>
                    <i className="fa-brands fa-instagram me-1" style={{ color: 'var(--cor-acento)' }}></i> @sabor_do_pescado
                </a>
                <hr className="border-secondary my-4" style={{ opacity: 0.2 }} />
                <p className="small mb-0" style={{ color: '#9CA3AF' }}>Desenvolvido por DORION TECNOLOGIA</p>
            </footer>

            {/* Offcanvas */}
            {isCartOpen && <div className="offcanvas-backdrop fade show" onClick={() => setIsCartOpen(false)}></div>}
            <div className={`offcanvas offcanvas-end ${isCartOpen ? 'show' : ''}`} style={{ visibility: isCartOpen ? 'visible' : 'hidden' }} tabIndex={-1}>
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title title-font"><i className="fa-solid fa-bag-shopping me-2" style={{ color: 'var(--cor-primaria)' }}></i>Seu Pedido</h5>
                    <button type="button" className="btn-close btn-close-white" onClick={() => setIsCartOpen(false)} aria-label="Close"></button>
                </div>
                
                <div className="offcanvas-body">
                    {Object.keys(cart).length === 0 ? (
                        <div className="text-center text-muted my-5">
                            <i className="fa-solid fa-cart-arrow-down display-4 d-block mb-3" style={{ color: '#D1D5DB' }}></i>
                            Seu carrinho está vazio.<br/>Adicione delícias do cardápio!
                        </div>
                    ) : (
                        <>
                            <div>
                                {Object.keys(cart).map(key => {
                                    const item = cart[key];
                                    const subtotal = item.qty * item.price;
                                    const variationText = item.optName !== 'Unidade' && item.optName !== 'Porção Única' ? `(${item.optName})` : '';
                                    
                                    return (
                                        <div key={key} className="cart-item">
                                            <div className="cart-item-info">
                                                <h6 className="cart-item-title">{item.name} <small className="text-muted fw-normal">{variationText}</small></h6>
                                                <p className="cart-item-meta">{formatCurrency(item.price)} x {item.qty} = <strong>{formatCurrency(subtotal)}</strong></p>
                                                
                                                <div className="d-flex align-items-center mt-2 gap-2">
                                                    <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQty(key, -1)}>-</button>
                                                    <span className="fw-bold px-1" style={{ color: 'var(--cor-texto)' }}>{item.qty}</span>
                                                    <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQty(key, 1)}>+</button>
                                                </div>
                                            </div>
                                            <button className="btn-trash" onClick={() => removeItem(key)} aria-label="Remover">
                                                <i className="bi bi-trash3-fill"></i>
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="checkout-box mt-3" style={{ backgroundColor: '#F9FAFB' }}>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span style={{ color: 'var(--cor-texto-secundario)', fontWeight: 500 }}>Subtotal</span>
                                    <strong style={{ color: 'var(--cor-texto)' }}>{formatCurrency(totalValue)}</strong>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                                    <span className="title-font fs-5" style={{ color: 'var(--cor-header)' }}>Total</span>
                                    <strong className="title-font fs-4" style={{ color: 'var(--cor-acento)' }}>{formatCurrency(totalValue)}</strong>
                                </div>
                            </div>

                            <div className="alert py-2 px-3 mt-4 mb-0" style={{ fontSize: '0.85rem', backgroundColor: 'rgba(220, 53, 69, 0.1)', border: '1px solid rgba(220, 53, 69, 0.2)', color: '#dc3545', fontWeight: 'bold' }}>
                                <i className="fa-solid fa-circle-exclamation me-2"></i>
                                ATENÇÃO: Trabalhamos apenas com RETIRADA NO LOCAL.
                            </div>

                            <form className="mt-4" onSubmit={generateWhatsAppOrder}>
                                <h6 className="title-font border-bottom pb-2 mb-3" style={{ color: 'var(--cor-header)' }}>Dados do Cliente</h6>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold" style={{ color: 'var(--cor-texto-secundario)' }}>Seu Nome *</label>
                                    <input type="text" className="form-control" value={nome} onChange={e => setNome(e.target.value)} placeholder="Como gosta de ser chamado?" required />
                                    <AnimatePresence>
                                        {nome.trim() !== '' && (
                                            <motion.div 
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 50 }}
                                                transition={{ duration: 0.3 }}
                                                className="alert mt-3 mb-0" 
                                                style={{ 
                                                    backgroundColor: '#f0fdf4', 
                                                    border: '2px solid #22c55e', 
                                                    color: '#166534', 
                                                    borderRadius: '8px',
                                                    fontSize: '0.9rem',
                                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                                                }}
                                            >
                                                <div className="d-flex align-items-center">
                                                    <i className="fa-solid fa-clock-rotate-left fs-4 me-3" style={{ color: '#22c55e' }}></i>
                                                    <div>
                                                        Assim que seu pedido for enviado, nossa equipe informará o tempo estimado para retirada.
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold" style={{ color: 'var(--cor-texto-secundario)' }}>Seu WhatsApp *</label>
                                    <input type="text" className="form-control" value={telefone} onChange={e => {
                                        const val = e.target.value.replace(/\D/g, '');
                                        let masked = val;
                                        if (val.length <= 11) {
                                            masked = val.replace(/^(\d{2})(\d)/g,"($1) $2").replace(/(\d)(\d{4})$/,"$1-$2");
                                        }
                                        setTelefone(masked);
                                    }} placeholder="(11) 99999-9999" required maxLength={15} />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label small fw-bold" style={{ color: 'var(--cor-texto-secundario)' }}>Observações do pedido (Opcional)</label>
                                    <textarea className="form-control" rows={2} value={obs} onChange={e => setObs(e.target.value)} placeholder="EX: tirar cebola, carne bem passada..."></textarea>
                                </div>

                                <button type="submit" className="btn-whatsapp-send mt-3" disabled={!isFormValid}>
                                    <i className="fa-brands fa-whatsapp fs-5"></i> ENVIAR PEDIDO AGORA
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {modalImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                        style={{
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            zIndex: 1050,
                            padding: '20px'
                        }}
                        onClick={() => setModalImage(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 15 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="position-relative"
                            style={{ maxWidth: '90vw', maxHeight: '85vh' }}
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="position-absolute d-flex align-items-center justify-content-center border-0"
                                style={{
                                    top: '-16px',
                                    right: '-16px',
                                    width: '36px',
                                    height: '36px',
                                    backgroundColor: '#ffffff',
                                    color: '#333',
                                    borderRadius: '50%',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                    zIndex: 10,
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s ease, background-color 0.2s ease'
                                }}
                                onClick={() => setModalImage(null)}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.1)';
                                    e.currentTarget.style.backgroundColor = '#f8f9fa';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                    e.currentTarget.style.backgroundColor = '#ffffff';
                                }}
                            >
                                <i className="fa-solid fa-xmark fs-5"></i>
                            </button>
                            <img
                                src={modalImage}
                                className="img-fluid"
                                style={{
                                    maxHeight: '85vh',
                                    objectFit: 'contain',
                                    borderRadius: '20px',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.25)'
                                }}
                                alt="Imagem do Produto Expandida"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Bottom Navigation */}
            <div className="mobile-bottom-nav d-md-none">
                <button className="mobile-nav-item" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <i className="fa-solid fa-list-ul"></i>
                    <span>Categorias</span>
                </button>
                
                <div className="mobile-nav-center-wrapper">
                    <button className="mobile-nav-center" onClick={() => setIsCartOpen(true)}>
                        <i className="fa-solid fa-cart-shopping"></i>
                        {totalQty > 0 && <span className="mobile-cart-badge">{totalQty}</span>}
                    </button>
                </div>
                
                <button className="mobile-nav-item" onClick={() => {
                    if (!isSearchVisible) {
                        setIsSearchVisible(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => document.getElementById('search-input')?.focus(), 500);
                    } else {
                        setIsSearchVisible(false);
                        setSearchQuery('');
                    }
                }}>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <span>Buscar</span>
                </button>
            </div>

        </>
    );
}
