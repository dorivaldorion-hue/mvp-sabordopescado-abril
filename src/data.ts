export const CONFIG = {
    NOME_EMPRESA: "Sabor do Pescado",
    SLOGAN: "Para curtir com quem ama viver bons momentos",
    WHATSAPP: "5534997701990", 
    TELEFONE_EXIBICAO: "5534997701990",
    ENDERECO: "Rua Machine Queirós, 2720 Jardim Brasília, Paranaíba 79500000",
    HORARIO: "✨Seu jantar de quarta a domingo✨ | 🕥 18h30m às 22h30m",
    INSTAGRAM: "@sabor_do_pescado",
    LOGO_URL: "", 
    IMAGEM_CAPA_URL: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774883860/hf_20260330_151443_1591b3dc-2849-4ae9-8a91-1164a0b8fea8_uoy6af.png"
};

export interface MenuOption {
    id: string;
    name: string;
    price: number;
    badge?: string;
}

export interface MenuItem {
    id?: string;
    name?: string;
    desc?: string;
    img?: string;
    options?: MenuOption[];
    isDivider?: boolean;
    title?: string;
    flavors?: string[];
    hasSugarOption?: boolean;
    hasIceOption?: boolean;
}

export interface MenuCategory {
    id: string;
    title: string;
    icon: string;
    items: MenuItem[];
}

export const MENU_DATA: MenuCategory[] = [
    {
        id: "cat-porcoes",
        title: "Porções",
        icon: "fa-solid fa-utensils",
        items: [
            {
                id: "porc-1",
                name: "Batata Frita Com Cheddar e Bacon",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445110/Batata_cheddar_e_bacon_r1ktyy.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 37.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 50.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "porc-2",
                name: "Batata Frita",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774881288/batata_frita_ow0sav.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 22.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 38.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "porc-3",
                name: "Picanha com Fritas",
                desc: "Picanha cortada em tiras, cebola e batata frita",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445116/Picanha_com_fritas_oje189.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 70.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 105.00, badge: "Mais Pedido" }
                ]
            },
            {
                id: "porc-4",
                name: "Mignon com Fritas",
                desc: "Filé Mignon cortado em tiras, cebola e batata frita",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445114/Mignon_com_fritas_owo7zu.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 70.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 105.00 }
                ]
            },
            {
                id: "porc-5",
                name: "Isca de Peixe",
                desc: "Tilápia em cubos, empanado na farinha de rosca e frito",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445114/Isca_de_til%C3%A1pia_h3djeo.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 66.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 85.00, badge: "Mais Pedido" }
                ]
            },
            {
                id: "porc-6",
                name: "Pacu *Contém Espinhas",
                desc: "Cortado em postas empanado e frito",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Por%C3%A7%C3%A3o_de_pacu_kpr9uv.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 46.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 70.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "porc-7",
                name: "Filé de Tilápia",
                desc: "Tiras de tilápia empanada e frito",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445113/Fil%C3%A9_de_til%C3%A1pia_jz7agv.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 46.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 70.00 }
                ]
            },
            {
                id: "porc-8",
                name: "Pintado ao Molho *Contém Espinhas",
                desc: "sem acompanhamentos",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445116/Pintado_ao_molho_sem_acompanhamentos_lpzld6.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 62.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 86.00 }
                ]
            },
            {
                id: "porc-9",
                name: "Quibe Frito",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Quibe_yrogjw.webp",
                options: [
                    { id: "meia", name: "Meia (12 unidades)", price: 35.00 },
                    { id: "inteira", name: "Inteira (24 unidades)", price: 48.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "porc-10",
                name: "Mandioca Frita",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774878979/mandioca_frita_k6rqcs.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 22.00 },
                    { id: "inteira", name: "Inteira (600g)", price: 35.00 }
                ]
            },
            {
                id: "porc-11",
                name: "Banana Milanesa",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774879802/banana_arvnnm.webp",
                options: [
                    { id: "meia", name: "Meia (300g)", price: 20.00 },
                    { id: "inteira", name: "Inteira (500g)", price: 30.00 }
                ]
            },
            {
                id: "porc-12",
                name: "Queijo Empanado",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Queijo_empanado_aa8mgb.webp",
                options: [
                    { id: "meia", name: "Meia (4 unidades)", price: 40.00 },
                    { id: "inteira", name: "Inteira (6 unidades)", price: 60.00 }
                ]
            },
            {
                id: "porc-13",
                name: "Presunto Empanado",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Presunto_empanado_jrxfqg.webp",
                options: [
                    { id: "meia", name: "Meia (4 unidades)", price: 40.00 },
                    { id: "inteira", name: "Inteira (6 unidades)", price: 60.00 }
                ]
            },
            { isDivider: true, title: "Porções Tamanho Único" },
            {
                id: "ptu-1",
                name: "Panceta",
                desc: "Panceta em rolo frita cortada em pedaços, servida com mandioca cozida",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445115/Panceta_rf4aig.webp",
                options: [ { id: "opt-1", name: "500g", price: 55.00 } ]
            },
            {
                id: "ptu-2",
                name: "Tilápia Recheada com Provolone",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Til%C3%A1pia_recheada_com_provolone_uxqk2t.webp",
                options: [ { id: "opt-1", name: "400g", price: 68.00 } ]
            },
            {
                id: "ptu-3",
                name: "Bolinho de Bacalhau",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Bolinho_de_bacalhau_i6zs6t.webp",
                options: [ { id: "opt-1", name: "500g", price: 48.00 } ]
            }
        ]
    },
    {
        id: "cat-alacarte-peixes",
        title: "Peixes à la carte",
        icon: "fa-solid fa-fish",
        items: [
            {
                id: "peix-1",
                name: "Moda da Casa",
                desc: "Pacu, Tilápia, Bolinho de Bacalhau, Quibe, Fritas, Mandioca, Arroz, Salada e Molho Tártaro. *Contém espinhas",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445115/Moda_da_casa_z6tucq.webp",
                options: [
                    { id: "meia", name: "Meia (4 pessoas)", price: 160.00 },
                    { id: "inteira", name: "Inteira (6 pessoas)", price: 238.00, badge: "Mais Vantajoso" }
                ]
            },
            {
                id: "peix-2",
                name: "Pintado ao Molho Vermelho",
                desc: "Postas de Pintado, Molho de Tomate caseiro, Pirão, Arroz e Salada. *Contém espinhas",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445117/Pintado_ao_molho_vermelho_b80lhx.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 95.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 130.00 }
                ]
            },
            {
                id: "peix-3",
                name: "Pintado à Baiana",
                desc: "Postas de Pintado, Molho de Tomate Caseiro, Camarão, Pimenta, Pirão, Arroz e Salada. *Contém espinhas",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445116/Pintado_a_baiana_ldcmbt.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 115.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 165.00 }
                ]
            },
            {
                id: "peix-4",
                name: "Filé de Tilápia a Parmegiana",
                desc: "Filé de Tilápia Empanado, Molho de Tomate caseiro, Mussarela, Orégano, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774878979/Parmegiana_de_til%C3%A1pia_nova_lmr3kn.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 130.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "peix-5",
                name: "Pacu com Fritas",
                desc: "Pacu, Batata Frita, Molho Tártaro, Arroz e Salada. *Contém espinhas",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445115/Pacu_com_fritas_azzsqo.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 88.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 125.00 }
                ]
            },
            {
                id: "peix-6",
                name: "Tilápia com Fritas",
                desc: "Tilápia, Batata Frita, Molho Tártaro, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Til%C3%A1pia_com_fritas_ldpmi8.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 88.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 125.00 }
                ]
            },
            {
                id: "peix-7",
                name: "Mista",
                desc: "Tilápia, Pacu, Fritas, Molho Tártaro, Arroz e Salada. *Contém Espinhas",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445114/Mista_zguau5.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 135.00 }
                ]
            },
            {
                id: "peix-8",
                name: "Isca com Fritas",
                desc: "Isca de Tilápia, Batata Frita, Molho Tártaro, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445114/Isca_com_fritas_ag3hyf.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 105.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 135.00 }
                ]
            },
            {
                id: "peix-9",
                name: "Tilápia Grelhada com Brócolis e Ervilha",
                desc: "Filé de Tilápia grelhado, Brócolis, Ervilha, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Tilapia_grelhada_com_brocolis_e_ervilhas_flwak0.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 115.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 160.00 }
                ]
            },
            {
                id: "peix-10",
                name: "Tilápia Grelhada com Catupiry e Alho Frito",
                desc: "Filé de Tilápia grelhado, palmito, catupiry original, alho frito, arroz e salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Til%C3%A1pia_grelhada_com_catupiry_e_alho_frito_fbzl52.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 130.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 185.00 }
                ]
            },
            {
                id: "peix-11",
                name: "Turbine suas Fritas com Cheddar e Bacon",
                desc: "Adicional disponível",
                img: "",
                options: [ { id: "opt-1", name: "Adicional", price: 18.00 } ]
            }
        ]
    },
    {
        id: "cat-alacarte-carnes",
        title: "Carnes à la carte",
        icon: "fa-solid fa-fire",
        items: [
            {
                id: "carne-1",
                name: "Picanha com Catupiry e Alho Frito",
                desc: "Picanha em tiras, catupiry original, alho frito, mandioca cozida, arroz e salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445116/Picanha_com_catupiry_e_alho_frito_izgjjo.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 140.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "carne-2",
                name: "Picanha do Chefe",
                desc: "Picanha em tiras, Mandioca Cozida, Tomate e Cebola em cubos, Farofa, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774447651/Picanha_do_chef_wvrifj.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 140.00 }
                ]
            },
            {
                id: "carne-3",
                name: "Picanha na Chapa",
                desc: "Picanha em Tiras, Tomate e Cebola em Cubos, Mussarela, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445116/Picanha_na_chapa_lri172.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 140.00 }
                ]
            },
            {
                id: "carne-4",
                name: "Filé na Chapa",
                desc: "Filé Mignon em Tiras, Tomate e Cebola em Cubos, Mussarela, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445113/Fil%C3%A9_na_chapa_uvu6gr.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 140.00 }
                ]
            },
            {
                id: "carne-5",
                name: "Filé Mignon com Catupiry e Alho Frito",
                desc: "Filé Mignon em Tiras, catupiry original, alho frito, mandioca cozida, arroz e salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445113/Fil%C3%A9_Mignon_com_Catupiry_e_Alho_Frito_sf3c16.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 140.00 }
                ]
            },
            {
                id: "carne-6",
                name: "Filé a Cubana",
                desc: "Filé Mignon Empanado, Banana, Queijo, Presunto, Doces em calda, Fritas, Arroz e Salada. *Não substituímos ingredientes exceto presunto por queijo e vice-versa",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445112/Fil%C3%A9_a_cubana_k7flmp.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas)", price: 125.00 },
                    { id: "inteira", name: "Inteira (4 pessoas)", price: 160.00 }
                ]
            },
            {
                id: "carne-7",
                name: "Filé Mignon a Parmegiana",
                desc: "Filé Mignon Empanado Frito, Molho de Tomate Caseiro, Mussarela, Orégano, Arroz e Salada",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445115/Parmegiana_de_fil%C3%A9_Mignon_jzdwzs.webp",
                options: [
                    { id: "meia", name: "Meia (2 pessoas / 300g)", price: 98.00 },
                    { id: "inteira", name: "Inteira (4 pessoas / 600g)", price: 130.00, badge: "Mais Pedido" }
                ]
            },
            {
                id: "carne-8",
                name: "Prato Executivo Filé de Tilápia em tiras",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 1: Filé de Tilápia em tiras",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445112/Executivo_fil%C3%A9_com_til%C3%A1pia_j5iijn.webp",
                options: [ { id: "opt-1", name: "Única", price: 45.00 } ]
            },
            {
                id: "carne-9",
                name: "Prato Executivo Isca de Peixe",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção Opção 2: Isca de Peixe",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445113/Executivo_Isca_de_Til%C3%A1pia_bnb1uj.webp",
                options: [ { id: "opt-1", name: "Única", price: 45.00 } ]
            },
            {
                id: "carne-10",
                name: "Prato Executivo Pacu",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 3: Pacu",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445110/Executivo_Pacu_com_postas_ncycri.webp",
                options: [ { id: "opt-1", name: "Única", price: 45.00 } ]
            },
            {
                id: "carne-11",
                name: "Prato Executivo Filé Mignon a Milanesa",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 4: Filé Mignon a Milanesa",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Executivo_fil%C3%A9_mignon_a_milanesa_zptsb8.webp",
                options: [ { id: "opt-1", name: "Única", price: 45.00 } ]
            },
            {
                id: "carne-12",
                name: "Prato Executivo Filé Mignon Grelhado",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 5: Filé Mignon Grelhado",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Executivo_fil%C3%A9_mignon_grelhado_m2acf5.webp",
                options: [ { id: "opt-1", name: "Única", price: 45.00 } ]
            },
            {
                id: "carne-13",
                name: "Executivos Especiais Filé Mignon c/ Catupiry e Alho Frito",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 6: Filé Mignon c/ Catupiry e Alho Frito",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774878979/executivo_fil%C3%A9_migno_grelhado_com_catupiry_e_alho_frito_ppwcl3.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            },
            {
                id: "carne-14",
                name: "Executivos Especiais Tilápia Grelhada c/ Catupiry, Alho Frito e Palmito",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 7: Tilápia Grelhada c/ Catupiry, Alho Frito e Palmito",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445112/Executivo_til%C3%A1pia_grelhada_com_catupiry_e_alho_frito_bjvem3.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            },
            {
                id: "carne-15",
                name: "Executivos Especiais Tilápia Grelhada c/ Brócolis e Ervilha",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro. Opção 8: Tilápia Grelhada c/ Brócolis e Ervilha",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Executivo_til%C3%A1pia_grelhada_com_br%C3%B3colis_e_ervilhas_ahuuum.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            },
            {
                id: "carne-16",
                name: "Executivos Especiais Tilápia a Parmegiana",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro.Opção 9: Tilápia a Parmegiana",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Executivo_Fil%C3%A9_de_Til%C3%A1pia_a_parmegiana_ac8rib.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            },
            {
                id: "carne-17",
                name: "Executivos Especiais Filé Mignon a Parmegiana",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro.Opção 10: Filé Mignon a Parmegiana",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445112/Executivo_fil%C3%A9_mignon_a_parmegiana_yeunai.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            },
            {
                id: "carne-18",
                name: "Executivos Especiais Pintado ao Molho",
                desc: "Arroz, Batata Frita, Pirão, Salada e Molho Tártaro.Opção 11: Pintado ao Molho",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445111/Executivo_pintado_ao_molho_p03rv5.webp",
                options: [ { id: "opt-1", name: "Única", price: 60.00 } ]
            }
        ]
    },
    {
        id: "cat-acompanhamentos",
        title: "Acompanhamentos",
        icon: "fa-solid fa-bowl-food",
        items: [
            {
                id: "acomp-1",
                name: "Arroz",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445110/Arroz_nqmkkr.webp",
                options: [
                    { id: "meia", name: "Meia", price: 10.00 },
                    { id: "inteira", name: "Inteira", price: 15.00 }
                ]
            },
            {
                id: "acomp-2",
                name: "Pirão",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445117/Pir%C3%A3o_xzyyy9.webp",
                options: [
                    { id: "meia", name: "Meia", price: 12.00 },
                    { id: "inteira", name: "Inteira", price: 22.00 }
                ]
            },
            {
                id: "acomp-3",
                name: "Mandioca Cozida",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774881288/mandicoa_cozida_lm1jsk.webp",
                options: [ { id: "opt-1", name: "Única", price: 8.00 } ]
            },
            {
                id: "acomp-4",
                name: "Farofa Caseira",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774878979/farofa_egkwsf.webp",
                options: [ { id: "opt-1", name: "Única", price: 10.00 } ]
            },
            {
                id: "acomp-5",
                name: "Vinagrete",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774878984/vinagrete_bx5wqo.webp",
                options: [ { id: "opt-1", name: "Única", price: 8.00 } ]
            },
            {
                id: "acomp-6",
                name: "Salada Simples",
                desc: "Alface, Tomate, Pepino, Repolho e Cenoura",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Salada_simples_ekliwd.webp",
                options: [
                    { id: "meia", name: "Meia", price: 20.00 },
                    { id: "inteira", name: "Inteira", price: 30.00 }
                ]
            },
            {
                id: "acomp-7",
                name: "Salada Completa",
                desc: "Alface, Tomate, Pepino, Repolho, Cenoura, Beterraba, Palmito e Azeitona",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Salada_completa_odde9a.webp",
                options: [
                    { id: "meia", name: "Meia", price: 35.00 },
                    { id: "inteira", name: "Inteira", price: 50.00 }
                ]
            },
            {
                id: "acomp-8",
                name: "Salada Tomate e Cebola",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445128/Salada_tomate_e_cebola_wbpr0t.webp",
                options: [ { id: "opt-1", name: "Única", price: 10.00 } ]
            },
            {
                id: "acomp-9",
                name: "Molho Tártaro",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445114/Molho_t%C3%A1rtaro_txwbe4.webp",
                options: [ { id: "opt-1", name: "Única", price: 4.00 } ]
            }
        ]
    },
    {
        id: "cat-frios",
        title: "Frios",
        icon: "fa-solid fa-cheese",
        items: [
            {
                id: "frios-1",
                name: "Porção de Frios",
                desc: "Queijo, Presunto, Palmito, Tomate e Azeitona",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445117/Por%C3%A7%C3%A3o_de_frios_psmszw.webp",
                options: [
                    { id: "meia", name: "Meia", price: 40.00 },
                    { id: "inteira", name: "Inteira", price: 60.00 }
                ]
            },
            {
                id: "frios-2",
                name: "Porção de Palmito",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774881313/palmito_emt5at.webp",
                options: [
                    { id: "meia", name: "Meia", price: 30.00 },
                    { id: "inteira", name: "Inteira", price: 55.00 }
                ]
            },
            {
                id: "frios-3",
                name: "Porção de Azeitona",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774881288/azeitona_sslcqm.webp",
                options: [
                    { id: "meia", name: "Meia", price: 18.00 },
                    { id: "inteira", name: "Inteira", price: 25.00 }
                ]
            },
            {
                id: "frios-4",
                name: "Porção de Palmito e Azeitona",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774881289/palmito_e_azeitona_w6guct.webp",
                options: [
                    { id: "meia", name: "Meia", price: 20.00 },
                    { id: "inteira", name: "Inteira", price: 35.00 }
                ]
            }
        ]
    },
    {
        id: "cat-kids",
        title: "Kids",
        icon: "fa-solid fa-face-smile",
        items: [
            {
                id: "kids-1",
                name: "Pratos Kids Filé de Tilápia em tiras",
                desc: "Arroz, Batata Frita e Pirão. Opção 1: Filé de Tilápia em tiras",
                img: "",
                options: [ { id: "opt-1", name: "Única", price: 35.00 } ]
            },
            {
                id: "kids-2",
                name: "Pratos Kids Isca de Peixe",
                desc: "Arroz, Batata Frita e Pirão. Opção 2: Isca de Peixe",
                img: "",
                options: [ { id: "opt-1", name: "Única", price: 35.00 } ]
            },
            {
                id: "kids-3",
                name: "Pratos Kids Filé Mignon a Milanesa",
                desc: "Arroz, Batata Frita e Pirão.  Opção 3: Filé Mignon a Milanesa",
                img: "",
                options: [ { id: "opt-1", name: "Única", price: 35.00 } ]
            },
            {
                id: "kids-4",
                name: "Pratos Kids Filé Mignon Grelhado",
                desc: "Arroz, Batata Frita e Pirão.Opção 4: Filé Mignon Grelhado",
                img: "",
                options: [ { id: "opt-1", name: "Única", price: 35.00 } ]
            }
        ]
    },
    {
        id: "cat-sobremesas",
        title: "Sobremesas",
        icon: "fa-solid fa-cake-candles",
        items: [
            {
                id: "sobr-1",
                name: "Clássica",
                desc: "Sorvete de Creme com Calda Quente de Banana",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Sorvete_de_creme_com_calda_de_banana_kjs422.webp",
                options: [ { id: "opt-1", name: "Única", price: 20.00 } ]
            },
            {
                id: "sobr-2",
                name: "Petit Gateau",
                desc: "Bolinho Quente de Chocolate, Sorvete de Creme",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445115/Petit_gateau_shp0j5.webp",
                options: [ { id: "opt-1", name: "Única", price: 25.00, badge: "Mais Pedido" } ]
            }
        ]
    },
    {
        id: "cat-bebidas",
        title: "Bebidas",
        icon: "fa-solid fa-glass-water",
        items: [
            // --- ÁGUAS ---
            {
                id: "refri-9",
                name: "Água s/Gás",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 5.00 } ]
            },
            {
                id: "refri-10",
                name: "Água c/Gás",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 5.00 } ]
            },
            // --- SUCOS ---
            {
                id: "suc-1",
                name: "Suco Natural de Laranja",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Sucos_naturais_e_polpas_de_frutas_um_litro_um_litro_e_meio_ou_2_litros_com_op%C3%A7%C3%B5es_de_escolher_a%C3%A7%C3%BAcar_e_gelo_h5z5zt.webp",
                hasSugarOption: true,
                hasIceOption: true,
                options: [
                    { id: "copo", name: "Copo", price: 13.00 },
                    { id: "jarra750", name: "Jarra 750ml", price: 22.00 },
                    { id: "jarra1500", name: "Jarra 1.500ml", price: 32.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "suc-2",
                name: "Suco Natural de Limão",
                desc: "",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Sucos_naturais_e_polpas_de_frutas_um_litro_um_litro_e_meio_ou_2_litros_com_op%C3%A7%C3%B5es_de_escolher_a%C3%A7%C3%BAcar_e_gelo_h5z5zt.webp",
                hasSugarOption: true,
                hasIceOption: true,
                options: [
                    { id: "copo", name: "Copo", price: 13.00 },
                    { id: "jarra750", name: "Jarra 750ml", price: 22.00 },
                    { id: "jarra1500", name: "Jarra 1.500ml", price: 32.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "suc-3",
                name: "Suco Polpa Fruta",
                desc: "Escolha o seu sabor favorito.",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Sucos_naturais_e_polpas_de_frutas_um_litro_um_litro_e_meio_ou_2_litros_com_op%C3%A7%C3%B5es_de_escolher_a%C3%A7%C3%BAcar_e_gelo_h5z5zt.webp",
                flavors: ["Abacaxi", "Abacaxi c/Hortelã", "Acerola", "Uva", "Maracujá", "Cajú", "Frutas Vermelhas"],
                hasSugarOption: true,
                hasIceOption: true,
                options: [
                    { id: "copo", name: "Copo", price: 15.00 },
                    { id: "jarra750", name: "Jarra 750ml", price: 25.00 },
                    { id: "jarra1500", name: "Jarra 1.500ml", price: 35.00, badge: "Melhor Custo" }
                ]
            },
            {
                id: "suc-4",
                name: "Suco Misto",
                desc: "Escolha o seu sabor favorito.",
                img: "https://res.cloudinary.com/dezwlu6p2/image/upload/v1774445129/Sucos_naturais_e_polpas_de_frutas_um_litro_um_litro_e_meio_ou_2_litros_com_op%C3%A7%C3%B5es_de_escolher_a%C3%A7%C3%BAcar_e_gelo_h5z5zt.webp",
                flavors: ["Laranja com Limão", "Laranja com Acerola", "Laranja com Maracujá", "Limão com Frutas Vermelhas", "Limão com Acerola"],
                hasSugarOption: true,
                hasIceOption: true,
                options: [
                    { id: "copo", name: "Copo", price: 20.00 },
                    { id: "jarra750", name: "Jarra 750ml", price: 28.00 },
                    { id: "jarra1500", name: "Jarra 1.500ml", price: 45.00, badge: "Melhor Custo" }
                ]
            },
            // --- REFRIGERANTES ---
            {
                id: "refri-1",
                name: "Coca Cola",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "1 Litro", price: 10.00 } ]
            },
            {
                id: "refri-2",
                name: "Guaraná Antártica",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "1 Litro", price: 8.00 } ]
            },
            {
                id: "refri-3",
                name: "Coca Cola Tradicional e Zero Açúcar",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "2 Litros", price: 15.00 } ]
            },
            {
                id: "refri-4",
                name: "Guaraná Cotuba",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "2 Litros", price: 10.00 } ]
            },
            {
                id: "refri-5",
                name: "Refrigerante Lata",
                desc: "Coca, Fanta, Guaraná Antártica, Soda, Coca Zero e Guaraná Zero",
                img: "",
                options: [ { id: "opt-1", name: "Lata", price: 7.50 } ]
            },
            {
                id: "refri-6",
                name: "Água Tônica Antarctica",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Lata", price: 8.00 } ]
            },
            {
                id: "refri-7",
                name: "Schweppes Citrus",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Lata", price: 8.00 } ]
            },
            {
                id: "refri-8",
                name: "H2O Limão / Limoneto",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 8.00 } ]
            },
            {
                id: "refri-11",
                name: "Copo c/Gelo",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 2.00 } ]
            },
            {
                id: "refri-12",
                name: "Copo Limão e Gelo",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 3.00 } ]
            },
            {
                id: "refri-13",
                name: "CDB",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 5.00 } ]
            },
            // --- CERVEJAS ---
            {
                id: "cerv-1",
                name: "Cerveja Heineken",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "600ml", price: 17.00 } ]
            },
            {
                id: "cerv-2",
                name: "Cerveja Heineken Long Neck",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "330ml", price: 12.00 } ]
            },
            {
                id: "cerv-3",
                name: "Cerveja Original",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "600ml", price: 15.00 } ]
            },
            {
                id: "cerv-4",
                name: "Cerveja Skol",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "600ml", price: 12.00 } ]
            },
            {
                id: "cerv-5",
                name: "Cerveja Brahma",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "600ml", price: 12.00 } ]
            },
            {
                id: "cerv-6",
                name: "Cerveja Antarctica",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "600ml", price: 12.00 } ]
            },
            {
                id: "cerv-7",
                name: "Cerveja Skol Lata",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "350ml", price: 7.00 } ]
            },
            {
                id: "cerv-8",
                name: "Cerveja Brahma Zero Long Neck",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "330ml", price: 10.00 } ]
            },
            {
                id: "cerv-9",
                name: "Heineken Zero Long Neck",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "330ml", price: 12.00 } ]
            },
            // --- DRINKS E VINHOS ---
            {
                id: "drink-1",
                name: "Caipirinha Limão",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 20.00 } ]
            },
            {
                id: "drink-2",
                name: "Caipiroska Limão",
                desc: "",
                img: "",
                options: [ { id: "opt-1", name: "Unidade", price: 25.00 } ]
            },
            {
                id: "drink-3",
                name: "Vinho Tinto Crevelim",
                desc: "Seco/Suave",
                img: "",
                options: [
                    { id: "garrafa", name: "Garrafa", price: 50.00 },
                    { id: "taca", name: "Taça", price: 12.00 }
                ]
            }
        ]
    }
];
