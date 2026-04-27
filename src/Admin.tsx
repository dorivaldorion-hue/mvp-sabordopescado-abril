import React, { useState, useEffect, useRef } from 'react';
import { auth, db } from './firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, onSnapshot, getDoc, updateDoc, query, where } from 'firebase/firestore';
import * as XLSX from 'xlsx';
import { differenceInDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import './Admin.css';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'products' | 'crm' | 'banner' | 'users'>('products');
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<'Master' | 'Administrador' | 'Denied' | null>(null);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(u => {
      if (!u) {
        window.location.hash = '#/login';
      } else {
        setUser(u);
        checkAccess(u);
      }
    });
    return unsub;
  }, []);

  const checkAccess = async (u: any) => {
    try {
      const invitesRef = collection(db, 'invites');
      const allInvites = await getDocs(invitesRef);
      
      if (allInvites.empty) {
        // First user ever -> Master
        await setDoc(doc(db, 'invites', u.uid), {
          name: u.displayName || 'Admin Inicial',
          email: u.email,
          status: 'Ativo',
          role: 'Master'
        });
        setRole('Master');
        return;
      }

      const q = query(invitesRef, where('email', '==', u.email));
      const userInvite = await getDocs(q);
      
      if (!userInvite.empty) {
        const data = userInvite.docs[0].data();
        if (data.status === 'Pendente') {
          await updateDoc(userInvite.docs[0].ref, { status: 'Ativo' });
        }
        setRole(data.role as 'Master' | 'Administrador');
      } else {
        setRole('Denied');
      }
    } catch(e) {
      console.error(e);
      setRole('Denied');
    }
  };

  if (!user) return null;

  if (role === 'Denied') {
    return (
      <div className="admin-bg d-flex align-items-center justify-content-center">
        <div className="admin-card text-center" style={{ maxWidth: '400px' }}>
          <i className="fa-solid fa-ban text-danger fs-1 mb-3"></i>
          <h4>Acesso Negado</h4>
          <p className="text-muted">Você não possui um convite ativo para acessar o painel. Contate o administrador Master.</p>
          <button className="admin-btn-primary mt-3 w-100" onClick={() => { auth.signOut(); window.location.hash = '#/login'; }}>Sair</button>
        </div>
      </div>
    );
  }

  if (!role) return <div className="admin-bg d-flex align-items-center justify-content-center"><h5>Verificando acessos...</h5></div>;

  return (
    <div className="admin-bg d-flex">
      {/* Sidebar */}
      <div className="admin-sidebar p-3">
        <div className="d-flex align-items-center gap-2 mb-5 px-2 mt-2">
          <h5 className="mb-0 fw-bold" style={{ letterSpacing: '0.5px' }}>Sabor do Pescado</h5>
        </div>
        
        <div className="d-flex flex-column gap-1 flex-grow-1">
          <button className={`admin-nav-btn ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
             <i className="fa-solid fa-utensils w-20px text-center"></i> Gestão do Cardápio
          </button>
          <button className={`admin-nav-btn ${activeTab === 'crm' ? 'active' : ''}`} onClick={() => setActiveTab('crm')}>
             <i className="fa-solid fa-chart-line w-20px text-center"></i> CRM e Relatórios
          </button>
          <button className={`admin-nav-btn ${activeTab === 'banner' ? 'active' : ''}`} onClick={() => setActiveTab('banner')}>
             <i className="fa-solid fa-bullhorn w-20px text-center"></i> Aviso / Banner
          </button>
          {role === 'Master' && (
            <button className={`admin-nav-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
               <i className="fa-solid fa-user-group w-20px text-center"></i> Usuários
            </button>
          )}
        </div>

        <button className="admin-nav-btn mt-auto" onClick={() => window.location.hash = ''}>
          <i className="fa-solid fa-arrow-left w-20px text-center"></i> Voltar ao Cardápio
        </button>
        <button className="admin-nav-btn text-danger mt-1 border-top border-secondary pt-3" style={{ borderRadius: '0', border: 'none', borderTopStyle: 'solid', borderWidth: '1px' }} onClick={() => { auth.signOut(); window.location.hash = '#/login'; }}>
          <i className="fa-solid fa-right-from-bracket w-20px text-center"></i> Sair do Painel
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-5 overflow-auto" style={{ maxHeight: '100vh' }}>
        {activeTab === 'products' && <ProductsTab />}
        {activeTab === 'crm' && <CRMTab />}
        {activeTab === 'banner' && <BannerTab />}
        {activeTab === 'users' && <UsersTab />}
      </div>
    </div>
  );
}

// ----- COMPONENTS ----- //

function ProductsTab() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', category: '', price: '', image: '', description: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchProducts = async () => {
    setLoading(true);
    const snap = await getDocs(collection(db, 'products'));
    const prods = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    // Sort alphabetically by name
    prods.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    setProducts(prods);
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const downloadTemplate = () => {
    const ws = XLSX.utils.json_to_sheet([{ name: "Exemplo Prato", category: "Categoria", price: 25.90, description: "Descrição...", image: "https://link..." }]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Cardapio");
    XLSX.writeFile(wb, "modelo_cardapio.xlsx");
  };

  const exportExcel = () => {
    const data = products.map(p => ({
        name: p.name, category: p.category, price: p.price || (p.options?.[0]?.price) || 0, description: p.description || '', image: p.image || p.img || ''
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Cardapio");
    XLSX.writeFile(wb, "export_cardapio.xlsx");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      
      let count = 0;
      for (let item of data as any[]) {
        if (item.name && item.category) {
          await setDoc(doc(collection(db, 'products')), {
            name: item.name,
            category: item.category,
            price: parseFloat(item.price || '0'),
            description: item.description || '',
            image: item.image || item.img || '',
            img: item.image || item.img || '' // Save to both for safety
          });
          count++;
        }
      }
      alert(`${count} produtos importados com sucesso!`);
      fetchProducts();
    };
    reader.readAsBinaryString(file);
  };

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 400;
                let scaleSize = MAX_WIDTH / img.width;
                if (scaleSize > 1) scaleSize = 1;
                canvas.width = img.width * scaleSize;
                canvas.height = img.height * scaleSize;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.7));
            };
            img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const compressed = await compressImage(e.target.files[0]);
      setForm({ ...form, image: compressed });
    }
  };

  const saveProduct = async () => {
    const itemData = {
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      description: form.description,
      image: form.image,
      img: form.image, // Ensure backward compatibility with ClientApp rendering
      options: [{ id: "opt-unico", name: "Unidade", price: parseFloat(form.price) }]
    };
    
    if (editingId) {
      // Use setDoc with merge to ensure options array isn't lost if the user previously had variations, unless we want to overwrite. Let's just update the first option or create it
      await updateDoc(doc(db, 'products', editingId), {
        name: form.name,
        category: form.category,
        price: parseFloat(form.price),
        description: form.description,
        image: form.image,
        img: form.image,
        "options": [{ id: "opt-unico", name: "Unidade", price: parseFloat(form.price) }]
      });
    } else {
      await setDoc(doc(collection(db, 'products')), itemData);
    }
    
    setShowModal(false);
    fetchProducts();
  };

  const openEdit = (p: any) => {
    setForm({ name: p.name, category: p.category, price: String(p.price || (p.options && p.options[0]?.price) || ''), description: p.description || '', image: p.image || p.img || '' });
    setEditingId(p.id);
    setShowModal(true);
  };

  const openNew = () => {
    setForm({ name: '', category: '', price: '', description: '', image: '' });
    setEditingId(null);
    setShowModal(true);
  };

  const filteredProducts = products.filter(p => p.name?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary pb-3 flex-wrap gap-3">
        <h2 className="mb-0 fw-bold">Cardápio</h2>
        <div className="d-flex gap-2 flex-wrap">
          <div className="position-relative">
            <i className="fa-solid fa-magnifying-glass position-absolute text-muted" style={{ left: '12px', top: '50%', transform: 'translateY(-50%)' }}></i>
            <input 
              type="text" 
              className="admin-input" 
              placeholder="Buscar produto..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: '250px', paddingLeft: '35px' }}
            />
          </div>
          <button className="admin-btn-outline" onClick={downloadTemplate}><i className="fa-solid fa-download"></i> Baixar Modelo</button>
          
          <label className="admin-btn-outline mb-0" style={{ cursor: 'pointer' }}>
            <i className="fa-solid fa-upload"></i> Importar Excel
            <input type="file" accept=".xlsx, .xls" hidden onChange={handleImport} />
          </label>

          <button className="admin-btn-outline" onClick={exportExcel}><i className="fa-solid fa-file-export"></i> Exportar</button>
          <button className="admin-btn-primary" onClick={openNew}><i className="fa-solid fa-plus me-2"></i> Novo Produto</button>
        </div>
      </div>

      <div className="admin-card p-0 overflow-hidden">
        {loading ? <div className="p-4">Carregando...</div> : (
          <table className="admin-table mb-0">
            <thead>
              <tr>
                <th style={{ width: '60px' }}>Imagem</th>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th className="text-end">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(p => {
                const imgSource = p.image || p.img;
                return (
                <tr key={p.id}>
                  <td>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {imgSource ? <img src={imgSource} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <i className="fa-solid fa-image text-muted"></i>}
                    </div>
                  </td>
                  <td className="fw-medium">
                    <i className="fa-solid fa-utensils text-muted me-2" style={{ fontSize: '0.8rem' }}></i>
                    {p.name}
                  </td>
                  <td className="text-muted">{p.category}</td>
                  <td>R$ {parseFloat(p.price || (p.options && p.options[0]?.price) || '0').toFixed(2)}</td>
                  <td className="text-end" style={{ minWidth: '120px' }}>
                    <button className="btn btn-sm btn-outline-light me-2" onClick={() => openEdit(p)} title="Editar"><i className="fa-solid fa-pen"></i></button>
                    <button className="btn btn-sm btn-outline-danger" onClick={async () => { await deleteDoc(doc(db, 'products', p.id)); fetchProducts(); }} title="Excluir"><i className="fa-regular fa-trash-can"></i></button>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
        )}
      </div>

      {/* Basic Bootstrap-like Overlay Modal for Product */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="admin-card" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflow: 'auto' }}>
            <h4 className="mb-4">{editingId ? 'Editar Produto' : 'Novo Produto'}</h4>
            
            <div className="mb-3">
              <label className="form-label text-muted small">Nome do Produto</label>
              <input className="admin-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Ex: Smash Burger" />
            </div>
            
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label text-muted small">Categoria</label>
                <input className="admin-input" value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="Ex: Lanches" />
              </div>
              <div className="col-md-6">
                <label className="form-label text-muted small">Preço (R$)</label>
                <input className="admin-input" type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="0.00" />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted small">Descrição</label>
              <textarea className="admin-input" rows={2} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Ingredientes etc..." />
            </div>

            <div className="mb-4">
              <label className="form-label text-muted small">Imagem do Produto</label>
              <div className="d-flex gap-2">
                <input className="admin-input flex-grow-1" value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="Cole a URL ou faça upload ->" />
                <button className="admin-btn-outline" onClick={() => fileInputRef.current?.click()}><i className="fa-solid fa-cloud-arrow-up"></i> Upload</button>
                <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleFileChange} />
              </div>
              {form.image && (
                <div className="mt-2" style={{ width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
                  <img src={form.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button className="admin-btn-outline" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="admin-btn-primary" onClick={saveProduct}>Salvar Produto</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CRMTab() {
  const [orders, setOrders] = useState<any[]>([]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any>(null);
  
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'orders'), snap => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() as any })));
    });
    return unsub;
  }, []);

  const totalReceita = orders.reduce((acc, o) => acc + (o.totalValue || 0), 0);
  const totalPedidos = orders.length;
  
  // Customers aggregation
  const clientsMap: Record<string, any> = {};
  orders.forEach(o => {
    const phone = o.customerPhone || 'Sem Número';
    if (!clientsMap[phone]) {
      clientsMap[phone] = { name: o.customerName || 'Cliente', phone, totalSpent: 0, ordersCount: 0, lastOrder: 0, allItems: [] };
    }
    clientsMap[phone].totalSpent += (o.totalValue || 0);
    clientsMap[phone].ordersCount += 1;
    if (o.createdAt > clientsMap[phone].lastOrder) clientsMap[phone].lastOrder = o.createdAt;
    
    if (o.items) {
      clientsMap[phone].allItems.push(...o.items);
    }
  });
  
  // Aggregate items per client for display
  Object.values(clientsMap).forEach(client => {
    const itemCounts: Record<string, number> = {};
    client.allItems.forEach((i: any) => {
      if (!itemCounts[i.name]) itemCounts[i.name] = 0;
      itemCounts[i.name] += i.qty || 1;
    });
    client.aggregatedItems = Object.entries(itemCounts).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty);
  });
  
  const clientesUnicos = Object.keys(clientsMap).length;
  
  const allClients = Object.values(clientsMap).sort((a, b) => b.totalSpent - a.totalSpent);
  const topClients = allClients.slice(0, 5);
  
  const retentionClients = allClients.filter(c => {
    if(!c.lastOrder) return false;
    return differenceInDays(new Date(), new Date(c.lastOrder)) > 15 && differenceInDays(new Date(), new Date(c.lastOrder)) <= 30;
  });

  const churnClients = allClients.filter(c => {
    if(!c.lastOrder) return false;
    return differenceInDays(new Date(), new Date(c.lastOrder)) > 30;
  });

  // Hot Items aggregation
  const itemsMap: Record<string, number> = {};
  orders.forEach(o => {
    if(o.items) {
      o.items.forEach((i: any) => {
        if(!itemsMap[i.name]) itemsMap[i.name] = 0;
        itemsMap[i.name] += i.qty || 1;
      });
    }
  });

  const topItems = Object.entries(itemsMap).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 5);

  const performExport = (withDetails: boolean) => {
    const dataToExport = allClients.map(c => {
      const base = {
        Nome: c.name,
        Telefone: c.phone,
        'Total Gasto': c.totalSpent,
        'Nº de Pedidos': c.ordersCount,
        'Último Pedido': c.lastOrder ? format(new Date(c.lastOrder), 'dd/MM/yyyy HH:mm') : ''
      };
      
      if (withDetails) {
        const details = c.aggregatedItems.map((ai: any) => `${ai.qty}x ${ai.name}`).join(', ');
        return { ...base, 'Produtos Consumidos': details };
      }
      return base;
    });

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Clientes");
    XLSX.writeFile(wb, "crm_clientes.xlsx");
    setShowExportModal(false);
  };

  const clearCRMData = async () => {
    setIsClearing(true);
    try {
      for (const order of orders) {
         await deleteDoc(doc(db, 'orders', order.id));
      }
      setShowClearConfirm(false);
    } catch (error) {
      console.error("Error clearing CRM:", error);
    } finally {
      setIsClearing(false);
    }
  };

  const callWhatsapp = (phone: string, name: string) => {
    const text = encodeURIComponent(`Olá ${name}, estamos com saudades! Temos uma oferta especial hoje no nosso cardápio: ${window.location.host}`);
    window.open(`https://wa.me/55${phone}?text=${text}`, '_blank');
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary pb-3">
        <h2 className="mb-0 fw-bold">CRM e Relatórios</h2>
        <div className="d-flex gap-2">
            <button className="admin-btn-outline border-danger text-danger" onClick={() => setShowClearConfirm(true)}>
            <i className="fa-solid fa-trash me-2"></i>Zerar Dados
            </button>
            <button className="admin-btn-outline text-success border-success" onClick={() => setShowExportModal(true)}>
            <i className="fa-solid fa-file-excel"></i> Exportar Relatório (Excel)
            </button>
        </div>
      </div>

      {showClearConfirm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333', maxWidth: '400px' }}>
            <h5 className="text-danger mb-3 fw-bold"><i className="fa-solid fa-triangle-exclamation me-2"></i>Atenção</h5>
            <p className="text-light mb-4">Você tem certeza que deseja APAGAR TODOS os pedidos e o histórico de clientes? Esta ação é <strong>irreversível</strong>.</p>
            <div className="d-flex gap-2 justify-content-end">
              <button className="admin-btn-outline" onClick={() => setShowClearConfirm(false)} disabled={isClearing}>Cancelar</button>
              <button className="admin-btn-primary" style={{ backgroundColor: '#dc3545' }} onClick={clearCRMData} disabled={isClearing}>
                {isClearing ? 'Apagando...' : 'Sim, Apagar Tudo'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showExportModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333', maxWidth: '400px', width: '100%' }}>
            <h5 className="text-light mb-3 fw-bold"><i className="fa-solid fa-file-export me-2 text-success"></i>Opções de Exportação</h5>
            <p className="text-muted mb-4">Escolha como deseja exportar os dados dos clientes para Excel.</p>
            <div className="d-flex flex-column gap-3 mb-4">
              <button className="admin-btn-outline d-flex align-items-center justify-content-center" onClick={() => performExport(false)}>
                Exportação Simples (Sem pratos consumidos)
              </button>
              <button className="admin-btn-outline text-success border-success d-flex align-items-center justify-content-center" onClick={() => performExport(true)}>
                Exportação Detalhada (Com consumo)
              </button>
            </div>
            <div className="text-end">
              <button className="btn btn-sm btn-secondary" onClick={() => setShowExportModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {selectedClient && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333', maxWidth: '500px', width: '100%', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h5 className="text-light fw-bold mb-1">{selectedClient.name}</h5>
                <p className="text-muted mb-0"><i className="fa-brands fa-whatsapp me-2 text-success"></i>{selectedClient.phone}</p>
              </div>
              <button className="btn btn-sm btn-outline-secondary border-0" onClick={() => setSelectedClient(null)}>
                <i className="fa-solid fa-xmark fs-5"></i>
              </button>
            </div>
            
            <div className="d-flex gap-3 mb-4 text-center">
               <div className="flex-fill p-2 rounded" style={{ backgroundColor: '#2a2a2a' }}>
                 <p className="text-muted mb-1" style={{ fontSize: '0.8rem' }}>Pedidos</p>
                 <p className="text-light fw-bold mb-0">{selectedClient.ordersCount}</p>
               </div>
               <div className="flex-fill p-2 rounded" style={{ backgroundColor: '#2a2a2a' }}>
                 <p className="text-muted mb-1" style={{ fontSize: '0.8rem' }}>Total Gasto</p>
                 <p className="text-success fw-bold mb-0">R$ {selectedClient.totalSpent.toFixed(2)}</p>
               </div>
            </div>

            <h6 className="text-light fw-bold mb-3 border-bottom border-secondary pb-2">Produtos Consumidos</h6>
            <div className="overflow-auto pe-2" style={{ flex: 1 }}>
              {selectedClient.aggregatedItems?.map((item: any, idx: number) => (
                <div key={idx} className="d-flex justify-content-between mb-2">
                  <span className="text-light">{item.name}</span>
                  <span className="text-muted fw-bold">{item.qty}x</span>
                </div>
              ))}
              {(!selectedClient.aggregatedItems || selectedClient.aggregatedItems.length === 0) && (
                <p className="text-muted text-center mt-3">Nenhum consumo registrado.</p>
              )}
            </div>
            
            <div className="text-end mt-4 pt-3 border-top border-secondary">
               <button className="btn btn-success" onClick={() => { callWhatsapp(selectedClient.phone.replace(/\D/g, ''), selectedClient.name); setSelectedClient(null); }}>
                 <i className="fa-brands fa-whatsapp me-2"></i>Contatar Cliente
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Metrics */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="admin-card">
            <div className="admin-card-title"><div style={{ padding: '6px', borderRadius: '6px', backgroundColor: '#333' }}><i className="fa-solid fa-arrow-trend-up" style={{ color: 'var(--cor-primaria)' }}></i></div> Receita Total</div>
            <div className="admin-card-value">R$ {totalReceita.toFixed(2)}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="admin-card">
            <div className="admin-card-title"><div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}><i className="fa-solid fa-users" style={{ color: '#3b82f6' }}></i></div> Total de Clientes</div>
            <div className="admin-card-value">{clientesUnicos}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="admin-card">
            <div className="admin-card-title"><div style={{ padding: '6px', borderRadius: '6px', backgroundColor: 'rgba(34, 197, 94, 0.1)' }}><i className="fa-solid fa-chart-pie" style={{ color: '#22c55e' }}></i></div> Pedidos Realizados</div>
            <div className="admin-card-value">{totalPedidos}</div>
          </div>
        </div>
      </div>

      {/* Lists */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="admin-card h-100">
            <h5 className="mb-4 fw-bold">Pratos Mais Vendidos</h5>
            <div className="d-flex flex-column gap-3">
              {topItems.map((ti, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-3">
                    <span className="text-secondary" style={{ width: '20px', fontWeight: 'bold' }}>{idx + 1}</span>
                    <span className="text-light">{ti.name}</span>
                  </div>
                  <span className="fw-bold fs-5" style={{ color: 'var(--cor-primaria)' }}>{ti.qty}x</span>
                </div>
              ))}
              {topItems.length === 0 && <p className="text-muted">Nenhum pedido registrado.</p>}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="admin-card h-100">
            <h5 className="mb-4 fw-bold">Top Clientes</h5>
            <div className="table-responsive">
              <table className="admin-table mb-0" style={{ fontSize: '0.9rem' }}>
                <thead>
                  <tr>
                    <th className="py-2">Cliente</th>
                    <th className="py-2 text-center">Pedidos</th>
                    <th className="py-2 text-end">Total Gasto</th>
                  </tr>
                </thead>
                <tbody>
                  {topClients.map((tc, idx) => (
                    <tr key={idx} onClick={() => setSelectedClient(tc)} style={{ cursor: 'pointer' }} className="admin-table-row-hover">
                      <td className="py-2">
                        <div className="d-flex align-items-center gap-2">
                          <div style={{ minWidth: '22px', height: '22px', borderRadius: '11px', backgroundColor: '#333', color: 'var(--cor-primaria)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.75rem' }}>{idx + 1}</div>
                          <div className="d-flex flex-column">
                            <span className="text-light fw-medium">{tc.name}</span>
                            <small className="text-muted" style={{ fontSize: '0.75rem' }}>{tc.phone}</small>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 text-center">
                        <span className="badge bg-secondary text-light">{tc.ordersCount}</span>
                      </td>
                      <td className="py-2 text-end fw-bold text-light">
                        R$ {tc.totalSpent.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {topClients.length === 0 && <p className="text-muted mt-3">Nenhum cliente registrado.</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Retention Alert */}
      <div className="admin-card admin-retention-card mb-4" style={{ border: retentionClients.length === 0 ? '1px solid #333' : undefined, backgroundColor: retentionClients.length === 0 ? 'transparent' : undefined }}>
        <h5 className={retentionClients.length > 0 ? "text-warning mb-4 fw-bold" : "text-muted mb-4 fw-bold"}><i className="fa-solid fa-clock-rotate-left me-2"></i> Alerta de Retenção ({'>'} 15 dias sem pedir)</h5>
        {retentionClients.length > 0 ? (
          <div className="row g-3">
            {retentionClients.map((rc, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="p-3" style={{ backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: '8px', border: '1px solid #333' }}>
                  <div className="d-flex justify-content-between mb-2">
                    <strong className="text-light text-truncate" style={{ maxWidth: '150px' }}>{rc.name}</strong>
                    <span className="text-warning" style={{ fontSize: '0.8rem' }}>{differenceInDays(new Date(), new Date(rc.lastOrder))} dias</span>
                  </div>
                  <div className="text-muted small mb-3">{rc.phone}</div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted" style={{ fontSize: '0.7rem' }}>Último: {format(new Date(rc.lastOrder), 'dd/MM/yyyy')}</span>
                    <button className="btn btn-sm text-warning p-0" style={{ fontSize: '0.85rem' }} onClick={() => callWhatsapp(rc.phone, rc.name)}>Enviar Oferta</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted mb-0">Nenhum cliente nesta categoria no momento.</p>
        )}
      </div>

      {/* Churn Alert */}
      <div className="admin-card admin-retention-card" style={{ border: churnClients.length === 0 ? '1px solid #333' : undefined, backgroundColor: churnClients.length === 0 ? 'transparent' : undefined }}>
        <h5 className={churnClients.length > 0 ? "text-danger mb-4 fw-bold" : "text-muted mb-4 fw-bold"}><i className="fa-solid fa-circle-exclamation me-2"></i> Clientes Inativos ({'>'} 30 dias sem pedir)</h5>
        {churnClients.length > 0 ? (
          <div className="row g-3">
            {churnClients.map((cc, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="p-3" style={{ backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: '8px', border: '1px solid #dc3545' }}>
                  <div className="d-flex justify-content-between mb-2">
                    <strong className="text-light text-truncate" style={{ maxWidth: '150px' }}>{cc.name}</strong>
                    <span className="text-danger fw-bold" style={{ fontSize: '0.8rem' }}>{differenceInDays(new Date(), new Date(cc.lastOrder))} dias</span>
                  </div>
                  <div className="text-muted small mb-3">{cc.phone}</div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted" style={{ fontSize: '0.7rem' }}>Último: {format(new Date(cc.lastOrder), 'dd/MM/yyyy')}</span>
                    <button className="btn btn-sm text-danger fw-bold p-0" style={{ fontSize: '0.85rem' }} onClick={() => callWhatsapp(cc.phone, cc.name)}>Tentar Recuperar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted mb-0">Nenhum cliente inativo no momento.</p>
        )}
      </div>

    </div>
  );
}

function BannerTab() {
  const [isActive, setIsActive] = useState(false);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const docSnap = await getDoc(doc(db, 'settings', 'banner'));
      if (docSnap.exists()) {
        const data = docSnap.data();
        setIsActive(data.isActive || false);
        setText(data.text || '');
      }
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    try {
      await setDoc(doc(db, 'settings', 'banner'), { isActive, text });
      alert('Aviso salvo! Agora todos os clientes verão este banner.');
    } catch(e) {
      console.error(e);
      alert('Erro ao salvar');
    }
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <div className="mb-4 border-bottom border-secondary pb-3">
        <h2 className="mb-1 fw-bold">Aviso / Banner</h2>
        <p className="text-muted mb-0">Configure a mensagem que aparece para os clientes ao abrir o cardápio.</p>
      </div>

      <div className="admin-card p-4" style={{ maxWidth: '800px' }}>
        <div className="d-flex justify-content-between align-items-center mb-4 pb-4 border-bottom border-secondary">
          <div>
            <h5 className="mb-1">Ativar Banner</h5>
            <small className="text-muted">Mostrar o banner quando o cliente acessar o site</small>
          </div>
          <div className="form-check form-switch">
            <input className="form-check-input" type="checkbox" role="switch" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="form-label text-muted">Mensagem do Banner</label>
          <textarea className="admin-input" rows={4} value={text} onChange={e => setText(e.target.value)} placeholder="Promoção hoje a partir de 2 lanches" />
        </div>
        
        <div className="d-flex justify-content-end">
          <button className="admin-btn-primary" onClick={handleSave}>Salvar Alterações</button>
        </div>
      </div>

      {isActive && text && (
        <div className="mt-5" style={{ maxWidth: '800px' }}>
          <p className="text-muted small mb-2 text-uppercase">Pré-visualização</p>
          <div style={{ backgroundColor: 'var(--cor-primaria)', color: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', fontWeight: '500' }}>
            {text}
          </div>
        </div>
      )}
    </div>
  );
}

function UsersTab() {
  const [users, setUsers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'Administrador' });

  const fetchUsers = async () => {
    const snap = await getDocs(collection(db, 'invites'));
    setUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleInvite = async () => {
    if (!form.email || !form.name) return alert('Preencha nome e e-mail.');
    try {
      // Usa um hash do email ou gera um ID aleatório, no FireStore usar addDoc para invites é mais fácil, mas precisamos relacionar depois
      await setDoc(doc(collection(db, 'invites')), {
        name: form.name,
        email: form.email.toLowerCase().trim(),
        role: form.role,
        status: 'Pendente'
      });
      setShowModal(false);
      setForm({ name: '', email: '', role: 'Administrador' });
      fetchUsers();
    } catch(e) {
      console.error(e);
      alert('Erro ao enviar convite');
    }
  };

  const removeUser = async (id: string) => {
    await deleteDoc(doc(db, 'invites', id));
    fetchUsers();
  };

  const changeRole = async (id: string, newRole: string) => {
    await updateDoc(doc(db, 'invites', id), { role: newRole });
    fetchUsers();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary pb-3">
        <div>
          <h2 className="mb-1 fw-bold">Gestão de Usuários</h2>
          <p className="text-muted mb-0">Gerencie quem tem acesso ao painel administrativo.</p>
        </div>
        <button className="admin-btn-primary" onClick={() => setShowModal(true)}><i className="fa-solid fa-plus me-2"></i> Novo Usuário</button>
      </div>

      <div className="admin-card p-0 overflow-hidden mt-4">
        <table className="admin-table mb-0">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Status</th>
              <th>Nível de Acesso</th>
              <th className="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td className="fw-medium">{u.name}</td>
                <td className="text-muted">{u.email}</td>
                <td>
                  <span style={{ fontSize: '0.8rem', padding: '4px 8px', borderRadius: '4px', backgroundColor: u.status === 'Ativo' ? 'rgba(34, 197, 94, 0.1)' : '#333', color: u.status === 'Ativo' ? '#22c55e' : 'var(--cor-primaria)' }}>
                    {u.status}
                  </span>
                </td>
                <td>
                  <select 
                    className="admin-input" 
                    value={u.role} 
                    onChange={(e) => changeRole(u.id, e.target.value)}
                    style={{ padding: '6px', width: 'auto', border: '1px solid #333' }}
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Master">Master</option>
                  </select>
                </td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeUser(u.id)} title="Remover Acesso"><i className="fa-regular fa-trash-can"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="admin-card" style={{ width: '100%', maxWidth: '500px' }}>
            <h4 className="mb-4">Convite de Acesso</h4>
            
            <div className="mb-3">
              <label className="form-label text-muted small">Nome</label>
              <input className="admin-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Fulano Silva" />
            </div>
            
            <div className="mb-3">
              <label className="form-label text-muted small">E-mail (Conta Google que fará o login)</label>
              <input className="admin-input" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="fulano@gmail.com" />
            </div>

            <div className="mb-4">
              <label className="form-label text-muted small">Nível de Acesso</label>
              <select className="admin-input" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                <option value="Administrador">Administrador (Ler relatórios, editar cardápio)</option>
                <option value="Master">Master (Acesso total)</option>
              </select>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button className="admin-btn-outline" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="admin-btn-primary" onClick={handleInvite}>Enviar Convite</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
