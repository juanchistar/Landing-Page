import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  /* ================================ ESPAÑOL ================================ */
  es: {
    translation: {
      page_title: "BlockMaker | 3D Home IP",
      nav: {
        infrastructure: "Infraestructura IP",
        propuesta: "Propuesta",
        ecosistema: "Ecosistema",
        roadmap: "Roadmap",
        whitepaper: "Whitepaper",
        paymaker: "PayMaker",
        animaker: "AniMaker",
        launchDapp: "Lanzar DApp",
      },
      hero: {
        badge: "El marketplace Web3 para creadores 3D",
        orbitalPhrase: "EL MARKETPLACE WEB3 PARA CREADORES 3D • SONEIUM L2 • IP ERC-1155",
        titleLine1: "Creá, tokenizá y vendé",
        titleLine2: "tus modelos 3D on-chain",
        subtitle:
          "BlockMaker conecta a artistas 3D con coleccionistas y estudios. Propiedad verificable, regalías automáticas y un marketplace descentralizado diseñado para tu arte.",
        ctaPrimary: "Lanzar DApp",
        ctaSecondary: "Leer Whitepaper",
      },
      infrastructure: {
        eyebrow: "Infraestructura de IP 3D Programable",
        titleLine1: "Tus diseños 3D son propiedad intelectual.",
        titleHighlight: "No solo archivos.",
        subtitle:
          "Si bien la copia local de un archivo no puede evitarse por completo una vez desencriptado, BlockMaker ofrece una defensa pragmática en capas: control de acceso criptográfico, marcas de agua geométricas auditables, licencias comerciales verificables y regalías ERC-2981 automatizadas sobre Soneium, uniendo la propiedad digital con la fabricación física bajo demanda.",
        cards: {
          storage: {
            badge: "Acceso Controlado · ERC-1155",
            title: "Almacenamiento Encriptado Token-Gated",
            description:
              "Los archivos STL/CAD de alta precisión no se exponen en URLs públicas por defecto. Los compradores exploran una vista previa 3D interactiva primero, mientras que los archivos protegidos están resguardados tras verificación de firma criptográfica para titulares válidos de licencias ERC-1155, reconociendo que los archivos locales quedan sujetos a la manipulación del usuario una vez desencriptados.",
          },
          watermarking: {
            badge: "Capa de Trazabilidad y Auditoría",
            title: "Marca de Agua en Malla Geométrica",
            description:
              "Las descargas autorizadas pueden incorporar una firma geométrica sutil y de sub-tolerancia vinculada a la wallet del comprador y al contexto de la transacción para facilitar la auditoría de procedencia ante filtraciones, reconociendo que el remodelado profundo o remallado off-chain puede degradar las marcas geométricas.",
          },
          licensing: {
            badge: "Derechos Personales vs. Comerciales",
            title: "Licencias Comerciales Verificables On-Chain",
            description:
              "Los creadores pueden distinguir derechos de impresión personal de Tokens de Licencia Comercial verificables y Print Passes (códigos de activación por uso o cupos de lote) para talleres, makers y marcas que producen bienes físicos, con prueba de licencia clara y regalías ERC-2981 automatizadas (97.5% creador / 2.5% tesorería) ejecutadas vía PayMaker o pagos compatibles en Soneium (USDC, USDSC, USDT, ETH).",
          },
          streaming: {
            badge: "Roadmap · IP Empresarial",
            title: "Cloud Slicing y Transmisión Directa a Impresoras",
            description:
              "Planificado para estudios y grandes titulares de IP que buscan un control más estricto sobre mallas fuente editables: transmitir instrucciones de corte listas para imprimir en lugar de archivos editables sin procesar, impulsando merchandising localizado bajo demanda y flujos inmediatos de regalías on-chain.",
          },
        },
        callout: {
          badge: "Ecosistema Soneium L2 · ERC-2981",
          title: "Diseñado para Licencias Verificables y Regalías Transparentes",
          description:
            "División automatizada del 97.5% para el creador y 2.5% para la tesorería aplicada a nivel de contrato inteligente en cada minteo, reventa y pase de fabricación comercial en Soneium.",
          primaryCta: "Lanzar DApp",
          secondaryCta: "Leer Whitepaper",
        },
      },
      soneiumAlignment: {
        eyebrow: "ALINEACIÓN CON SONEIUM ENTERTAINMENT & IP",
        title: "De la Protección de IP a la Mercancía Bajo Demanda y la Co-Creación de Fans",
        lead:
          "BlockMaker conecta la propiedad digital en Soneium con la manufactura física real, permitiendo a creadores y fans co-crear personajes en AniMaker y licenciar piezas 3D listas para imprimir. Priorizamos un onboarding sin fricción mediante PayMaker y otros medios de pago compatibles en Soneium (como integraciones y alianzas con Startale), respaldado por una hoja de ruta de tokens y portales de aplicaciones onchain del ecosistema.",
        pillars: {
          merchandise: {
            badge: "Consumer & IP Fit",
            title: "Mercancía y Co-Creación de Fans",
            copy:
              "Permite a titulares de IP, creadores y comunidades transformar activos 3D en mercancía física licenciada y piezas co-creadas, con división automatizada de regalías vía ERC-2981 (97.5% creador / 2.5% protocolo).",
            footer: "ERC-2981 Royalties · 97.5% / 2.5%",
            statusLabel: "Verified",
          },
          onboarding: {
            badge: "Accessible Flow",
            title: "Onboarding y UX sin Fricción",
            copy:
              "Diseñado para abstraer fricciones innecesarias de Web3, permitiendo que makers y usuarios cotidianos se concentren en crear, licenciar y producir físicamente en lugar de lidiar con mecánicas complejas de wallets.",
            footer: "UX Abstraída · Enfoque Maker",
            statusLabel: "Testnet Flow",
          },
          tokenRoadmap: {
            badge: "ECOSYSTEM ALIGNMENT",
            title: "Hoja de Ruta de Tokens y Ecosistema Soneium",
            copy:
              "Respaldado por una hoja de ruta definida de emisión de tokens que impulsa la utilidad y la participación en Soneium, con arquitectura preparada para sumarse a directorios y portales de aplicaciones onchain del ecosistema.",
            footer: "Soneium Ecosystem · Utility Roadmap",
            statusLabel: "Roadmap",
          },
        },
      },
      propuesta: {
        eyebrow: "Propuesta de valor",
        titlePrefix: "Por qué elegir",
        subtitle:
          "Infraestructura Web3 pensada para que los creadores 3D sean dueños de su trabajo y de sus ganancias.",
        cards: {
          ownership: {
            title: "Propiedad Real y Anti-Censura",
            text: "Tus diseños .stl y .3mf se direccionan por contenido (content-addressed) sobre IPFS, con archivado multi-proveedor (Filecoin / Arweave) en roadmap para reforzar la disponibilidad a largo plazo sin depender de un único proveedor.",
          },
          earnings: {
            title: "Ganancias Directas",
            text: "Olvidate de las comisiones abusivas. Llevate el 97.5% de cada venta en el marketplace (split 97.5% / 2.5% a tesorería) directamente a tu wallet, con PayMaker para cobros no custodiales (split 99/1) y liquidación de royalties on-chain que no depende de un único checkout.",
          },
          speed: {
            title: "Velocidad y Bajo Costo",
            text: "Construido sobre Soneium L2 (actualmente en entorno de pruebas Minato Testnet · Chain ID 1946). Disfrutá de transacciones rápidas con comisiones de red mínimas.",
          },
        },
      },
      ecosistema: {
        eyebrow: "Pipeline de producción Web3",
        titlePrefix: "El Ciclo de Vida del",
        titleHighlight: "Diseño",
        subtitle:
          "De la primera idea en tu software favorito hasta la pieza física en la impresora, BlockMaker conecta cada etapa del flujo con trazabilidad y valor real.",
        stageLabel: "Etapa {{step}}",
        steps: {
          creation: {
            tag: "Diseño & CAD",
            title: "Creación y Herramientas",
            description:
              "Integración fluida para creadores. Ya sea que modeles en software CAD, Blender, crees personajes en AniMaker, o utilices generadores paramétricos y vectorizadores web, BlockMaker es la bóveda definitiva para tus archivos .stl y .3mf.",
          },
          onchain: {
            tag: "Blockchain & IP",
            title: "Infraestructura On-Chain",
            description:
              "Respaldado por Soneium L2 y almacenamiento distribuido. La capa actual combina DesignRegistry3D (ERC-1155 / ERC-2981) con metadatos extensibles (ipRights) en IPFS, mientras que ERC-8432 e IP Graph extienden y potencian —sin reemplazar— el sistema de licencias y royalties de BlockMaker en Soneium. Los cobros y licencias se liquidan vía PayMaker u otros medios de pago compatibles sobre Soneium L2 (Minato Testnet · 1946).",
          },
          fabrication: {
            tag: "Utilidad en el Mundo Real",
            title: "Fabricación Física",
            description:
              "Del contrato inteligente a la cama de impresión. Licencias verificables listas para materializarse.",
          },
        },
      },
      roadmap: {
        eyebrow: "Evolución y Metas",
        titlePrefix: "Hoja de",
        titleHighlight: "Ruta",
        subtitle:
          "Nuestro camino estratégico para construir el estándar Web3 de tokenización, licenciamiento y fabricación de modelos 3D.",
        phaseLabel: "Fase {{n}}",
        phases: {
          p1: {
            title: "Cimentación e Infraestructura",
            items: [
              "Despliegue de contratos base (ERC-1155, Royalty Engine) en Testnet Soneium Minato.",
              "Integración del puente entre IPFS y el estado on-chain.",
              "Lanzamiento del Frontend: Visor React Three Fiber con ofuscación de malla.",
              "Testing de carga: Emulación de compras y cálculo de gas fees.",
              "Sistema de acceso híbrido Web2 + Web3 (Google OAuth + MetaMask/RainbowKit en Soneium Minato Testnet 1946), permitiendo a creadores 3D sin wallet registrarse, subir modelos con huella SHA-256 en IPFS (modos preview_only / personal_free), acumular puntos pendientes en el Leaderboard anónimo (bm-xxxx...xxxx) y vincular su wallet cuando quieran sin volver a subir archivos.",
              "AniMaker Alpha (play.blockmaker.xyz) en Soneium Minato Testnet: arena 3D jugable 1v1 con personajes riggeados precargados, importación directa de mallas .GLB / .FBX y exportación .STL para pruebas abiertas de combate.",
            ],
          },
          p2: {
            title: "Mainnet y Experiencia de Usuario",
            items: [
              "Lanzamiento en Soneium Mainnet (Chain ID 1868) con entrega encriptada de archivos IPFS token-gated.",
              "Resiliencia de almacenamiento: archivado y respaldo multi-proveedor (Filecoin / Arweave en roadmap) junto a IPFS.",
              "Licencias Comerciales Verificables On-Chain (uso personal vs. talleres y marcas) con regalías ERC-2981.",
              "Códigos de Licencia Activa y Royalties (Print Passes): códigos únicos de activación vinculados a licencias on-chain (ERC-1155 / ERC-2981) para control de uso, cupos de lotes comerciales, sellos QR verificables y distribución automática de royalties vía PayMaker u otros medios de pago compatibles.",
              "Compatibilidad con ERC-8432 / IP Graph (sujeta a la estabilización del estándar): pensada para potenciar —y no reemplazar— la capa de licencias y royalties de BlockMaker, haciendo que los modelos 3D registrados y sus Print Passes sean descubribles y verificables en otros marketplaces, portales y agentes de IA de Soneium.",
              "Pipeline de marcas de agua geométricas en malla para auditoría de procedencia en descargas.",
              "Perfiles de Creador Verificado y Tiendas: verificación opcional de creadores (vinculación con redes/dominio propio y ENS opcional, ej. creator.eth) con insignia verificada para dar confianza a los compradores y prevenir suplantaciones.",
              "Account Abstraction: Inicios de sesión sociales y transacciones sin gas para usuarios no técnicos.",
              "Integración de rampas Fiat (tarjetas de crédito a stablecoins).",
              "Integración nativa de PayMaker (pay.blockmaker.xyz) como método de pago no custodial en USDC con liquidación automática 99% / 1% dentro de la dApp de BlockMaker.",
              "Lanzamiento de AniMaker Beta en Soneium Mainnet: generación IA de personajes 3D desde texto o imagen (Idea/Imagen → 3D), poderes personalizados, minteo directo de luchadores con IP registrada on-chain, licenciamiento en BlockMaker y cobros nativos con PayMaker.",
            ],
          },
          p3: {
            title: "Expansión del Ecosistema y Tokenización",
            items: [
              "Creación y lanzamiento de WalletMaker (wallet nativa del ecosistema para gestionar activos 3D, licencias y pagos en Soneium).",
              "Evento de Generación del Token (TGE) de Utilidad y Gobernanza.",
              "Minería de Liquidez y Airdrops retroactivos para early adopters.",
              "Activación de pools de Staking para reducción de fees.",
              "Split Contracts y grafo de derivadas/remixes (IP Graph como extensión condicional): distribución automática de ganancias para diseños colaborativos y derivados.",
              "Piloto Enterprise: Cloud Slicing y transmisión directa a impresoras (G-code sin exponer mallas editables).",
              "Pilotos comerciales con estudios e IPs (figuras y merchandising bajo demanda sin inventario).",
              "Licenciamiento comercial de fan-art con regalías automáticas on-chain (ERC-2981).",
              "Red de talleres locales de impresión 3D para fabricación y entrega distribuida.",
              "Actualización de AniMaker a Unreal Engine (UE5): salto a motor AAA de próxima generación con fidelidad visual cinematográfica, físicas avanzadas y combates multijugador escalables.",
            ],
          },
          p4: {
            title: "Descentralización Total y DAOs",
            items: [
              "Arbitraje Descentralizado para moderación de derechos de autor.",
              "Modelos paramétricos on-chain: Scripts de OpenSCAD que generan STLs únicos al mintear.",
              "Transición completa de la tesorería a la DAO de BlockMaker.",
              "BlockMaker Slicer y alianzas con laminadores: paquetes encriptados con AES-256 descifrados exclusivamente en memoria autorizada o directamente en la impresora mediante llaves vinculadas al dispositivo.",
            ],
          },
        },
      },
      whitepaper: {
        badge: "Documentación Técnica Oficial",
        tabs: {
          core: "Whitepaper Principal (v1.1)",
          addendum: "Anexo IP 3D (Sec. 08 · v1.3)",
        },
        core: {
          badge: "Documentación Técnica · v1.1",
          titlePrefix: "Fundamentos y",
          titleHighlight: "Arquitectura",
          text: "Descubrí los detalles técnicos detrás de BlockMaker. Explorá nuestra arquitectura de contratos inteligentes en Soneium, el modelo de almacenamiento descentralizado en IPFS, las licencias activas (Print Passes) y la liquidación automática de royalties para creadores 3D.",
          specs: {
            execution: "Ejecución en Soneium L2",
            storage: "Almacenamiento Inmutable IPFS",
            royalty: "97.5% creador / 2.5% tesorería · PayMaker 99% / 1%",
          },
          sections: {
            licensingTitle: "Licencias Activas (Print Passes) y Royalties Agnósticos al Pago",
            licensingText:
              "El modelo comercial se basa en Licencias Activas y Códigos de Activación (Print Passes) vinculados a licencias on-chain (ERC-1155 / ERC-2981) para control de uso, cupos de lotes comerciales y sellos QR verificables. La liquidación automática de royalties (97.5% creador / 2.5% tesorería en marketplace y 99% / 1% vía PayMaker) vive en el smart contract y es agnóstica al medio de pago: PayMaker es el riel nativo preferido, pero el protocolo soporta otros pagos compatibles en Soneium (USDC, USDSC, USDT y ETH).",
            erc8432Title: "Compatibilidad ERC-8432 (Soneium IP) y Perfiles Verificados",
            erc8432Text:
              "La integración futura con ERC-8432 / IP Graph (sujeta a la estabilización del estándar) está pensada para potenciar —y no reemplazar— la capa de licencias y royalties de BlockMaker, haciendo que los modelos registrados y sus Print Passes sean descubribles y verificables en marketplaces, portales y agentes de IA de Soneium.",
            profilesText:
              "Perfiles de Creador Verificado y Tiendas: verificación opcional vinculando redes o dominio propio y ENS opcional (ej. creator.eth), con insignia verificada para dar confianza a compradores y prevenir suplantaciones.",
            roadmapTitle: "Evolución Progresiva por Capas",
            roadmapPhases: [
              {
                label: "Fase 1 (Actual – Testnet Minato 1946):",
                text: "Trazabilidad con hashes SHA-256 en IPFS y Soneium, onboarding híbrido Web2/Web3 y pruebas sin dinero real.",
              },
              {
                label: "Fase 2 (Mainnet 1868):",
                text: "Licencias activas (Print Passes), royalties automáticos multitoken, perfiles verificados y compatibilidad condicional con ERC-8432.",
              },
              {
                label: "Fase 3 (Expansión):",
                text: "Pilotos de Cloud Slicing (entrega de G-code sin exponer mallas crudas).",
              },
              {
                label: "Fase 4 (Consolidación):",
                text: "BlockMaker Slicer nativo y alianzas con laminadores para descifrado AES-256 en memoria autorizada o directamente en la impresora mediante llaves vinculadas al dispositivo.",
              },
            ],
            custodyNote:
              "Aclaración de intermediación tecnológica: en producción, BlockMaker no custodia fondos —los pagos ocurren directamente entre comprador y creador mediante smart contracts— y en la etapa actual de testnet no existen transacciones con dinero real. Asimismo, no existe un DRM infalible sobre archivos locales una vez descifrados; las capas de seguridad evolucionan progresivamente junto con el ecosistema de IP de Soneium.",
          },
          readButton: "Descargar Whitepaper Base (PDF)",
          viewButton: "Ver Whitepaper v1.1",
        },
        addendum: {
          badge: "Anexo Técnico del Whitepaper · Sec. 08",
          titlePrefix: "Infraestructura de IP en 3D y",
          titleHighlight: "Gestión de Derechos",
          subtitle:
            "Arquitectura de protección por capas, licenciamiento comercial on-chain y liquidación programable de regalías para la manufactura física bajo demanda en Soneium.",
          specs: {
            protocol: "BlockMaker Infrastructure",
            network: "Soneium L2 (Minato / Mainnet)",
            standards: "ERC-1155 / ERC-2981",
            status: "v1.3 — Especificación Técnica",
          },
          summary:
            "Alineado con la tesis de IP de Soneium y Sony: conecta licencias digitales con producción física local mediante defensa en 4 capas, marcas geométricas auditables y contratos de regalías sin intermediarios logísticos.",
          resilienceTitle: "Almacenamiento Resiliente y Compatibilidad IP Graph",
          resilienceText:
            "Almacenamiento descentralizado sobre IPFS hoy con archivado multi-proveedor (Filecoin / Arweave) en roadmap, y compatibilidad condicional con ERC-8432 / IP Graph sujeta a la estabilización del estándar.",
          readButton: "Descargar Anexo Técnico IP (PDF)",
          viewButton: "Ver Anexo en Nueva Pestaña",
        },
        specs: {
          execution: "Ejecución en Soneium L2",
          storage: "Almacenamiento Inmutable IPFS",
          royalty: "97.5% para el Creador",
        },
        download: "Descargar Whitepaper (PDF)",
        button: "Leer Whitepaper",
        readButton: "Leer Whitepaper",
      },
      testnet: {
        pillPrefix: "Soneium Minato Testnet",
        networkBadge: "Soneium Minato L2",
        mvpBadge: "Alpha MVP",
        contractLabel: "Contrato Verificado",
        copy: "Copiar Contrato",
        copied: "¡Copiado!",
        viewExplorer: "Ver en Blockscout",
        notice: "BlockMaker opera actualmente en modo Alpha MVP sobre la red de pruebas Soneium Minato.",
      },
      paymaker: {
        badge: "PAYMAKER · TESTNET ON-CHAIN",
        titlePrefix: "Introduciendo pagos en USDC sobre",
        titleHighlight: "Soneium Minato",
        subtitle:
          "Diseñado para creadores 3D, talleres de impresión y comercios Web3. PayMaker opera en Soneium Minato Testnet (Chain ID 1946) con mUSDC (stablecoin de prueba) y prepara soporte para USDC nativo en Soneium Mainnet (1868), con split automático 99% comercio / 1% fee y recibos verificables.",
        contractLabel: "PayMakerRouter (Minato 1946)",
        viewExplorer: "Ver en Blockscout",
        highlights: {
          network: {
            label: "mUSDC (1946) · USDC (1868)",
            title: "Soneium Minato Testnet",
            desc: "En Minato Testnet (1946) utiliza mUSDC (stablecoin de prueba); USDC nativo aplica al despliegue en Soneium Mainnet (1868).",
          },
          split: {
            label: "Split On-Chain",
            title: "99% Comercio / 1% Fee",
            desc: "Liquidación directa a la wallet del comercio en cada cobro, sin intermediarios.",
          },
          receipts: {
            label: "Trazabilidad",
            title: "Recibos Verificables",
            desc: "Comprobantes on-chain auditables con historial en tiempo real en el dashboard.",
          },
        },
        ctaPrimary: "Abrir PayMaker",
        ctaSecondary: "Ir al Dashboard",
      },
      animaker: {
        badge: "CONSIGNA DEL ECOSISTEMA",
        status: "SOON",
        subtitle:
          "Generá tu personaje en 3D en AniMaker, peleá en combates 1v1, registrá y licenciá su IP en BlockMaker, y resolvé cobros de forma nativa con PayMaker.",
        cards: {
          c1: {
            title: "Idea o Imagen a 3D",
            desc: "Generá tu personaje en 3D a partir de una idea o imagen de referencia.",
          },
          c2: {
            title: "Confirmar Luchador",
            desc: "Revisá tu personaje en 3D e incorporalo directo al sistema de combate.",
          },
          c3: {
            title: "Batallas 1v1",
            desc: "Entrá al ring con tu personaje y combatí en batallas estilo arcade.",
          },
          c4: {
            title: "Mint NFT",
            desc: "Minteá tu personaje en Soneium con su propiedad intelectual registrada on-chain.",
          },
          c5: {
            title: "3D Export & 3D Print",
            desc: "Exportá tu personaje en STL o 3MF con registro de IP on-chain en BlockMaker y llevalo a impresión 3D.",
          },
        },
      },
      closingCta: {
        badge: "Economía Creadora On-Chain",
        titlePrefix: "¿Listo para tokenizar tus",
        titleHighlight: "modelos 3D?",
        subtitle:
          "Conectá tu wallet, protegé tu propiedad intelectual con licencias descentralizadas y comenzá a vender en Soneium L2.",
        primaryButton: "Lanzar DApp",
      },
      footer: {
        copyright: "© 2026 BlockMaker. Todos los derechos reservados.",
        poweredBy: "Impulsado por",
        soneiumTitle: "Soneium — Ecosistema y Red L2 de Sony",
        soneiumAria: "Visitar el sitio oficial de Soneium (abre en nueva pestaña)",
        terms: "Términos y Condiciones",
        privacy: "Política de Privacidad",
        disclaimer: "Descargo de Responsabilidad",
      },
      legal: {
        modalClose: "Cerrar",
        openFullPage: "Abrir en página completa →",
        badge: "Marco Legal y Protocolo",
        terms: {
          title: "Términos y Condiciones",
          lastUpdated: "Última actualización: Noviembre 2026",
          sections: [
            {
              heading: "1. Protocolo Descentralizado y Aceptación",
              content:
                "BlockMaker es una interfaz web descentralizada que facilita la interacción con contratos inteligentes autónomos desplegados en la red Soneium L2. Al acceder a esta plataforma, conectar tu billetera Web3 o utilizar nuestros servicios, aceptas someterte a estos Términos y Condiciones.",
            },
            {
              heading: "2. Arquitectura No Custodial y Billeteras",
              content:
                "BlockMaker opera bajo un modelo estrictamente no custodial. En ningún momento custodiamos, poseemos ni tenemos acceso a tus claves privadas, frases semilla o activos digitales. Eres el único y exclusivo responsable de la seguridad de tu billetera y de autorizar cada transacción on-chain.",
            },
            {
              heading: "3. Almacenamiento Inmutable en IPFS vía Pinata",
              content:
                "Los archivos de diseño 3D (.stl, .3mf) y sus metadatos asociados se almacenan y distribuyen a través del Sistema de Archivos Interplanetario (IPFS) mediante servicios de pinning en la nube (como Pinata). Una vez confirmado un bloque en Soneium, los identificadores criptográficos (CID) quedan permanentemente enlazados al token sin posibilidad de censura o eliminación centralizada.",
            },
            {
              heading: "4. Transacciones, Tarifas y Pasarelas Fiat Externas",
              content:
                "Las transacciones con criptomonedas son irreversibles por diseño de la blockchain. Para usuarios que opten por adquirir licencias mediante métodos de pago tradicionales (tarjetas de crédito), la transacción es gestionada íntegramente por un Merchant of Record externo (como Paddle), bajo sus propios términos de servicio, facturación y políticas de cumplimiento KYC/AML.",
            },
            {
              heading: "5. Derechos de Autor y Regalías de Creador",
              content:
                "Los creadores conservan la propiedad intelectual de sus diseños. Al tokenizar un modelo, el Royalty Engine codificado en los Smart Contracts garantiza que el 97.5% de cada transacción se liquide instantáneamente en la billetera del creador, deduciendo únicamente las comisiones de red de Soneium.",
            },
          ],
        },
        privacy: {
          title: "Política de Privacidad",
          lastUpdated: "Última actualización: Diciembre 2026",
          sections: [
            {
              heading: "1. Privacidad por Diseño (Privacy-First)",
              content:
                "En BlockMaker, los usuarios Web3 pueden navegar e interactuar utilizando únicamente su dirección pública de billetera, sin proporcionar datos personales. Quienes eligen iniciar sesión con Google (mediante Supabase Auth) permiten almacenar únicamente su identificador de usuario, nombre visible y avatar para gestionar su perfil privado y sus puntos pendientes. En el Leaderboard público, los usuarios Web2 sin wallet conectada se muestran con un identificador anónimo (bm-xxxx...xxxx), sin exponer nunca su nombre ni correo electrónico.",
            },
            {
              heading: "2. Datos Públicos On-Chain",
              content:
                "Toda interacción con contratos inteligentes en Soneium L2 genera registros públicos e inmutables (dirección de wallet, hash de transacción, balances de tokens). Esta información es inherente a la tecnología blockchain y es visible para cualquier explorador de bloques.",
            },
            {
              heading: "3. Red IPFS y Pinata",
              content:
                "Los modelos 3D y metadatos subidos por los artistas se transmiten a nodos IPFS mediante Pinata para asegurar su persistencia descentralizada. Recomendamos a los creadores no incluir datos personales en los archivos o descripciones de sus modelos.",
            },
            {
              heading: "4. Procesamiento de Pagos Fiat (Paddle)",
              content:
                "Si realizas pagos con tarjeta o moneda fiduciaria, los datos de facturación son recopilados directamente por nuestro proveedor de pagos externo (Paddle). BlockMaker nunca procesa, visualiza ni almacena números de tarjeta de crédito ni datos bancarios.",
            },
            {
              heading: "5. Almacenamiento Local del Navegador",
              content:
                "Utilizamos almacenamiento local estándar (localStorage) exclusivamente para recordar tus preferencias de interfaz, como el idioma seleccionado (ES/EN) o el tema visual. No empleamos cookies de rastreo de terceros con fines publicitarios.",
            },
          ],
        },
        disclaimer: {
          title: "Descargo de Responsabilidad",
          lastUpdated: "Última actualización: Noviembre 2026",
          sections: [
            {
              heading: "1. Naturaleza Tecnológica Experimental",
              content:
                "El protocolo BlockMaker y los contratos inteligentes de la red Soneium se ofrecen 'tal cual' ('as-is') y 'según disponibilidad'. La tecnología Web3 conlleva riesgos inherentes de software, congestión de red, bifurcaciones y posibles vulnerabilidades de contratos inteligentes.",
            },
            {
              heading: "2. Exención de Asesoramiento Financiero",
              content:
                "Ninguna información proporcionada en esta landing page, en la DApp o en el Whitepaper constituye asesoramiento financiero, legal o de inversión. La compra y tenencia de activos digitales conlleva riesgo de pérdida de capital.",
            },
            {
              heading: "3. Responsabilidad de Fabricación y Modelos 3D",
              content:
                "BlockMaker es un facilitador de licencias digitales y archivos de diseño. No verificamos la viabilidad estructural, resistencia mecánica ni idoneidad para fines críticos (médicos, aeronáuticos o de seguridad) de los archivos .stl o .3mf. El usuario final o fabricante asume total responsabilidad sobre los parámetros de impresión, calibración y uso del objeto físico resultante.",
            },
            {
              heading: "4. Pérdida Irreversible de Claves",
              content:
                "Al tratarse de una arquitectura no custodial, BlockMaker carece de herramientas para recuperar contraseñas, revertir transacciones o restaurar fondos ante el extravío de tus claves privadas o frases de recuperación.",
            },
          ],
        },
      },
    },
  },

  /* ================================ ENGLISH ================================ */
  en: {
    translation: {
      page_title: "BlockMaker | 3D Home IP",
      nav: {
        infrastructure: "IP Infrastructure",
        propuesta: "Why BlockMaker",
        ecosistema: "Ecosystem",
        roadmap: "Roadmap",
        whitepaper: "Whitepaper",
        paymaker: "PayMaker",
        animaker: "AniMaker",
        launchDapp: "Launch DApp",
      },
      hero: {
        badge: "The Web3 marketplace for 3D creators",
        orbitalPhrase: "THE WEB3 MARKETPLACE FOR 3D CREATORS • SONEIUM L2 • ERC-1155 IP",
        titleLine1: "Create, tokenize and sell",
        titleLine2: "your 3D models on-chain",
        subtitle:
          "BlockMaker connects 3D artists with collectors and studios. Verifiable ownership, automated royalties, and a decentralized marketplace built for your craft.",
        ctaPrimary: "Launch DApp",
        ctaSecondary: "Read Whitepaper",
      },
      infrastructure: {
        eyebrow: "Programmable 3D IP Infrastructure",
        titleLine1: "Your 3D Designs Are Intellectual Property.",
        titleHighlight: "Not Just Files.",
        subtitle:
          "While local file copying cannot be completely prevented once decrypted, BlockMaker delivers a pragmatic layered defense: cryptographic access gating, auditable mesh watermarking, verifiable commercial licensing, and automated ERC-2981 royalties built on Soneium—bridging digital ownership with on-demand physical manufacturing.",
        cards: {
          storage: {
            badge: "Controlled Access · ERC-1155",
            title: "Token-Gated Encrypted Storage",
            description:
              "High-precision STL/CAD files are not exposed on public URLs by default. Buyers explore an interactive 3D preview first, while protected files are gated behind cryptographic signature verification for valid ERC-1155 license holders—recognizing that local files remain subject to user handling once decrypted.",
          },
          watermarking: {
            badge: "Traceability & Audit Layer",
            title: "Geometric Mesh Watermarking",
            description:
              "Authorized downloads can embed a subtle, sub-tolerance geometric signature tied to the buyer's wallet and transaction context to aid provenance auditing if a leak occurs—while acknowledging that heavy mesh re-modeling or remeshing off-chain can degrade geometric watermarks.",
          },
          licensing: {
            badge: "Personal vs. Commercial Rights",
            title: "Verifiable On-Chain Commercial Licenses",
            description:
              "Creators can distinguish personal printing rights from verifiable Commercial License Tokens and Print Passes (activation codes by usage or batch quotas) for workshops, makers, and brands producing physical goods—enabling clear licensing proof and automated ERC-2981 royalties (97.5% creator / 2.5% treasury split) settled via PayMaker or compatible Soneium payments (USDC, USDSC, USDT, ETH).",
          },
          streaming: {
            badge: "Roadmap · Enterprise IP",
            title: "Cloud Slicing & Direct-to-Printer Streaming",
            description:
              "Planned for studios and major IP holders seeking tighter control over editable source meshes: streaming printer-ready slicing instructions rather than raw editable files to support localized on-demand merchandise and instant on-chain royalty flows.",
          },
        },
        callout: {
          badge: "Soneium L2 Ecosystem · ERC-2981",
          title: "Engineered for Verifiable Licensing and Fair Royalty Splits",
          description:
            "Automated 97.5% creator / 2.5% treasury splits enforced at the smart contract level on every mint, secondary transfer, and commercial fabrication license on Soneium.",
          primaryCta: "Launch dApp",
          secondaryCta: "Technical Whitepaper",
        },
      },
      soneiumAlignment: {
        eyebrow: "ALIGNED WITH SONEIUM ENTERTAINMENT & IP",
        title: "From IP Protection to On-Demand Merchandise & Fan Co-Creation",
        lead:
          "BlockMaker bridges digital ownership on Soneium with real-world physical manufacturing, enabling creators and fans to co-create characters in AniMaker and license printable 3D assets. We prioritize low-friction onboarding powered by PayMaker alongside other compatible payment methods on Soneium (such as Startale integrations and ecosystem partnerships), backed by a clear token roadmap and integration across Soneium's onchain app portals.",
        pillars: {
          merchandise: {
            badge: "Consumer & IP Fit",
            title: "Merchandise & Fan Co-Creation",
            copy:
              "Enables IP holders, creators, and communities to turn 3D assets into licensed physical merchandise and co-created pieces—with automated ERC-2981 royalty splits (97.5% creator / 2.5% protocol).",
            footer: "ERC-2981 Royalties · 97.5% / 2.5%",
            statusLabel: "Verified",
          },
          onboarding: {
            badge: "Accessible Flow",
            title: "Low-Friction Onboarding & UX",
            copy:
              "Designed to abstract unnecessary crypto friction so makers and everyday users focus on creating, licensing, and manufacturing rather than complex wallet mechanics.",
            footer: "Abstracted UX · Maker-First",
            statusLabel: "Testnet Flow",
          },
          tokenRoadmap: {
            badge: "ECOSYSTEM ALIGNMENT",
            title: "Token Roadmap & Soneium Ecosystem",
            copy:
              "Backed by a defined token issuance roadmap supporting utility and participation on Soneium, with architecture ready to integrate into onchain app portals across the ecosystem.",
            footer: "Soneium Ecosystem · Utility Roadmap",
            statusLabel: "Roadmap",
          },
        },
      },
      propuesta: {
        eyebrow: "Value proposition",
        titlePrefix: "Why choose",
        subtitle:
          "Web3 infrastructure designed so 3D creators truly own their work — and their earnings.",
        cards: {
          ownership: {
            title: "True Ownership & Censorship Resistance",
            text: "Your .stl and .3mf designs use content-addressed storage on IPFS, with multi-provider archival (Filecoin / Arweave) on the roadmap to strengthen long-term availability without relying on a single pinning provider.",
          },
          earnings: {
            title: "Direct Earnings",
            text: "Forget predatory platform fees. Keep 97.5% of every marketplace sale (97.5% / 2.5% treasury split) settled straight to your wallet, complemented by PayMaker for non-custodial checkout (99/1 split) with on-chain royalty settlement that does not depend on a single checkout.",
          },
          speed: {
            title: "Speed & Low Cost",
            text: "Built on Soneium L2 (currently running in Minato Testnet · Chain ID 1946). Enjoy fast transactions with minimal network gas fees.",
          },
        },
      },
      ecosistema: {
        eyebrow: "Web3 production pipeline",
        titlePrefix: "The Design",
        titleHighlight: "Lifecycle",
        subtitle:
          "From the first sketch in your favorite software to the finished part on the print bed, BlockMaker connects every stage of the workflow with full traceability and real value.",
        stageLabel: "Workflow Stage {{step}}",
        steps: {
          creation: {
            tag: "Design & CAD",
            title: "Creation & Tooling",
            description:
              "Seamless integration for creators. Whether you model in CAD software, Blender, create characters in AniMaker, or use parametric generators and web vectorizers, BlockMaker is the ultimate vault for your .stl and .3mf files.",
          },
          onchain: {
            tag: "Blockchain & IP",
            title: "On-Chain Infrastructure",
            description:
              "Powered by Soneium L2 and distributed storage. The current layer combines DesignRegistry3D (ERC-1155 / ERC-2981) with extensible IPFS metadata (ipRights), while ERC-8432 and IP Graph extend and enhance—without replacing—BlockMaker's licensing and royalty system on Soneium. Payments and licenses settle via PayMaker or other compatible payment methods on Soneium L2 (Minato Testnet · 1946).",
          },
          fabrication: {
            tag: "Real-World Utility",
            title: "Physical Fabrication",
            description:
              "From Smart Contract to print bed. Verifiable licenses, ready to be materialized.",
          },
        },
      },
      roadmap: {
        eyebrow: "Milestones & Vision",
        titlePrefix: "Our",
        titleHighlight: "Roadmap",
        subtitle:
          "Our strategic path to building the Web3 standard for 3D model tokenization, licensing and fabrication.",
        phaseLabel: "Phase {{n}}",
        phases: {
          p1: {
            title: "Foundation & Infrastructure",
            items: [
              "Deployment of core contracts (ERC-1155, Royalty Engine) on Soneium Minato Testnet.",
              "Bridging IPFS storage with on-chain state.",
              "Frontend launch: React Three Fiber viewer with mesh obfuscation.",
              "Load testing: purchase simulation and gas fee benchmarking.",
              "Hybrid Web2 + Web3 onboarding (Google OAuth + MetaMask/RainbowKit on Soneium Minato Testnet 1946), enabling non-wallet 3D creators to sign up, upload models with SHA-256 proof to IPFS (preview_only / personal_free modes), earn pending points on the anonymized Leaderboard (bm-xxxx...xxxx), and link a wallet later without re-uploading files.",
              "AniMaker Alpha (play.blockmaker.xyz) on Soneium Minato Testnet: playable 1v1 3D fighting arena with pre-rigged fighters, direct .GLB / .FBX import, and .STL export for open combat testing.",
            ],
          },
          p2: {
            title: "Mainnet & User Experience",
            items: [
              "Launch on Soneium Mainnet (Chain ID 1868) with token-gated encrypted IPFS file delivery.",
              "Storage resilience: multi-provider archival and backup (Filecoin / Arweave on roadmap) alongside IPFS.",
              "Verifiable On-Chain Commercial Licenses (personal vs. workshop/brand rights) with ERC-2981 royalties.",
              "Active Licensing & Royalty Codes (Print Passes): unique activation codes tied to on-chain licenses (ERC-1155 / ERC-2981) for usage tracking, commercial batch quotas, verifiable QR badges, and automated royalty distribution via PayMaker or other supported payment methods.",
              "ERC-8432 / IP Graph compatibility (subject to standard stabilization): designed to extend—not replace—BlockMaker’s licensing and royalty layer, making registered 3D assets and Print Passes discoverable and verifiable across Soneium marketplaces, portals, and AI agents.",
              "Geometric mesh watermarking pipeline for provenance auditing of authorized downloads.",
              "Verified Creator Profiles & Storefronts: opt-in creator verification (social/domain linking and optional ENS, e.g. creator.eth) with a verified badge to build buyer trust and combat impersonation.",
              "Account Abstraction: social logins and gasless transactions for non-crypto-native users.",
              "Fiat On-Ramps integration (credit cards to stablecoins).",
              "Native integration of PayMaker (pay.blockmaker.xyz) as a non-custodial USDC payment method with automated 99% / 1% settlement inside the BlockMaker dApp.",
              "AniMaker Beta launch on Soneium Mainnet: AI 3D character generation from text or image (Idea/Image → 3D), custom special powers, direct on-chain fighter IP minting, BlockMaker licensing, and native PayMaker checkout.",
            ],
          },
          p3: {
            title: "Ecosystem Expansion & Tokenization",
            items: [
              "Creation and launch of WalletMaker (native ecosystem wallet to manage 3D assets, licenses, and payments on Soneium).",
              "Token Generation Event (TGE) for the Utility & Governance token.",
              "Liquidity Mining and retroactive Airdrops for early adopters.",
              "Staking pools activation for fee reductions.",
              "Split Contracts & derivative/remix graph (IP Graph as a conditional extension): automated revenue sharing for collaborative and derivative designs.",
              "Enterprise IP pilot: Cloud Slicing & Direct-to-Printer Streaming for studios and brands (G-code without raw meshes).",
              "Commercial pilots with studios and IP holders (on-demand figures and merch with zero inventory).",
              "Commercial fan-art licensing with automated on-chain royalties (ERC-2981).",
              "Local 3D printing workshop network for distributed manufacturing and fulfillment.",
              "AniMaker upgrade to Unreal Engine (UE5): migration to a next-generation AAA engine with cinematic visual fidelity, advanced physics, and scalable multiplayer combat.",
            ],
          },
          p4: {
            title: "Full Decentralization & DAO",
            items: [
              "Decentralized Arbitration for copyright dispute resolution.",
              "On-chain parametric models: OpenSCAD scripts that generate unique STLs at mint.",
              "Full treasury handover to the BlockMaker DAO.",
              "BlockMaker Slicer & slicer partnerships: encrypted AES-256 packages decrypted exclusively in authorized memory or directly on the printer via device-bound keys.",
            ],
          },
        },
      },
      whitepaper: {
        badge: "Official Technical Documentation",
        tabs: {
          core: "Core Whitepaper (v1.1)",
          addendum: "3D IP Addendum (Sec. 08 · v1.3)",
        },
        core: {
          badge: "Technical Documentation · v1.1",
          titlePrefix: "Fundamentals &",
          titleHighlight: "Architecture",
          text: "Dive into the technical details behind BlockMaker. Explore our Smart Contract architecture on Soneium, our decentralized IPFS storage model, active licensing (Print Passes), and automated royalty settlement for 3D creators.",
          specs: {
            execution: "Soneium L2 Execution",
            storage: "IPFS Immutable Storage",
            royalty: "97.5% creator / 2.5% treasury · PayMaker 99% / 1%",
          },
          sections: {
            licensingTitle: "Active Licensing (Print Passes) & Payment-Agnostic Royalties",
            licensingText:
              "The commercial model is built on Active Licenses and Activation Codes (Print Passes) tied to on-chain licenses (ERC-1155 / ERC-2981) for usage tracking, commercial batch quotas, and verifiable QR badges. Automated royalty settlement (97.5% creator / 2.5% treasury in marketplace and 99% / 1% via PayMaker) lives in the smart contract and is payment-agnostic: PayMaker is the preferred native rail, while the protocol supports other compatible payments on Soneium (USDC, USDSC, USDT, and ETH).",
            erc8432Title: "ERC-8432 Compatibility (Soneium IP) & Verified Profiles",
            erc8432Text:
              "Future integration with ERC-8432 / IP Graph (subject to standard stabilization) is designed to extend—not replace—BlockMaker’s licensing and royalty layer, making registered models and their Print Passes discoverable and verifiable across Soneium marketplaces, portals, and AI agents.",
            profilesText:
              "Verified Creator Profiles & Storefronts: opt-in verification linking social accounts or a custom domain and optional ENS (e.g. creator.eth), with a verified badge to build buyer trust and combat impersonation.",
            roadmapTitle: "Progressive Layered Evolution",
            roadmapPhases: [
              {
                label: "Phase 1 (Current – Minato Testnet 1946):",
                text: "Traceability via SHA-256 hashes on IPFS and Soneium, hybrid Web2/Web3 onboarding, and testing with no real-money transactions.",
              },
              {
                label: "Phase 2 (Mainnet 1868):",
                text: "Active licenses (Print Passes), multi-token automated royalties, verified profiles, and conditional ERC-8432 compatibility.",
              },
              {
                label: "Phase 3 (Expansion):",
                text: "Cloud Slicing pilots (G-code delivery without exposing raw editable meshes).",
              },
              {
                label: "Phase 4 (Consolidation):",
                text: "Native BlockMaker Slicer and slicer partnerships for AES-256 decryption in authorized memory or directly on the printer via device-bound keys.",
              },
            ],
            custodyNote:
              "Non-custodial technical intermediation: in production, BlockMaker never custodies funds—payments settle directly between buyer and creator via smart contracts—and in the current testnet stage there are no real-money transactions. Likewise, no infallible DRM exists for local files once decrypted; security layers evolve progressively alongside Soneium’s IP ecosystem.",
          },
          readButton: "Download Core Whitepaper (PDF)",
          viewButton: "View Whitepaper v1.1",
        },
        addendum: {
          badge: "Whitepaper Technical Addendum · Sec. 08",
          titlePrefix: "Programmable 3D IP Infrastructure &",
          titleHighlight: "Rights Management",
          subtitle:
            "Layered protection architecture, verifiable on-chain commercial licensing, and programmable royalty settlement for on-demand physical manufacturing on Soneium.",
          specs: {
            protocol: "BlockMaker Infrastructure",
            network: "Soneium L2 (Minato / Mainnet)",
            standards: "ERC-1155 / ERC-2981",
            status: "v1.3 — Technical Spec",
          },
          summary:
            "Aligned with Soneium and Sony's IP thesis: bridging digital licenses with local physical manufacturing through a 4-layer defense, auditable mesh watermarking, and intermediary-free on-chain royalty contracts.",
          resilienceTitle: "Resilient Storage & IP Graph Compatibility",
          resilienceText:
            "Decentralized storage on IPFS today with multi-provider archival (Filecoin / Arweave) on the roadmap, plus conditional ERC-8432 / IP Graph compatibility subject to standard stabilization.",
          readButton: "Download IP Addendum (PDF)",
          viewButton: "View Addendum in New Tab",
        },
        specs: {
          execution: "Soneium L2 Execution",
          storage: "IPFS Immutable Storage",
          royalty: "97.5% Creator Royalty Split",
        },
        download: "Download Whitepaper (PDF)",
        button: "Read Whitepaper",
        readButton: "Read Whitepaper",
      },
      testnet: {
        pillPrefix: "Soneium Minato Testnet",
        networkBadge: "Soneium Minato L2",
        mvpBadge: "Alpha MVP",
        contractLabel: "Verified Contract",
        copy: "Copy Contract",
        copied: "Copied!",
        viewExplorer: "View on Blockscout",
        notice: "BlockMaker is currently operating in Alpha MVP on Soneium Minato Testnet.",
      },
      paymaker: {
        badge: "PayMaker · On-Chain Payment Gateway",
        titlePrefix: "Introducing USDC payments on",
        titleHighlight: "Soneium Minato",
        subtitle:
          "Built for 3D creators, print farms, and Web3 merchants. PayMaker runs on Soneium Minato Testnet (Chain ID 1946) using mUSDC (test stablecoin), with native USDC reserved for Soneium Mainnet (1868), featuring a 99% merchant / 1% fee split and verifiable receipts.",
        contractLabel: "PayMakerRouter (Minato 1946)",
        viewExplorer: "View on Blockscout",
        highlights: {
          network: {
            label: "mUSDC (1946) · USDC (1868)",
            title: "Soneium Minato Testnet",
            desc: "Runs on mUSDC (test stablecoin) on Minato Testnet (1946); native USDC applies to Soneium Mainnet (1868).",
          },
          split: {
            label: "Smart Contract Split",
            title: "99% Merchant / 1% Fee",
            desc: "Direct settlement to the merchant wallet on every payment without intermediaries.",
          },
          receipts: {
            label: "Proof of Payment",
            title: "Verifiable Receipts",
            desc: "Auditable on-chain receipts with real-time order tracking in the merchant dashboard.",
          },
        },
        ctaPrimary: "Open PayMaker",
        ctaSecondary: "Merchant Dashboard",
      },
      animaker: {
        badge: "ECOSYSTEM MOTTO",
        status: "SOON",
        subtitle:
          "Generate your 3D character in AniMaker, fight in 1v1 battles, own & license its IP on BlockMaker, and settle payments natively via PayMaker.",
        cards: {
          c1: {
            title: "Idea or Image to 3D",
            desc: "Generate your 3D character directly from a prompt or reference image.",
          },
          c2: {
            title: "Confirm Fighter",
            desc: "Preview your 3D character and bring it straight into the combat system.",
          },
          c3: {
            title: "1v1 Battles",
            desc: "Step into the arena with your character and fight in arcade-style battles.",
          },
          c4: {
            title: "Mint NFT",
            desc: "Mint your character on Soneium with its intellectual property registered on-chain.",
          },
          c5: {
            title: "3D Export & 3D Print",
            desc: "Export your character in 3D (STL / 3MF) with on-chain IP registration on BlockMaker and bring it to 3D printing.",
          },
        },
      },
      closingCta: {
        badge: "On-Chain Creator Economy",
        titlePrefix: "Ready to tokenize your",
        titleHighlight: "3D models?",
        subtitle:
          "Connect your wallet, protect your IP with decentralized licensing, and start selling on Soneium L2.",
        primaryButton: "Launch DApp",
      },
      footer: {
        copyright: "© 2026 BlockMaker. All rights reserved.",
        poweredBy: "Powered by",
        soneiumTitle: "Soneium — Sony's Layer 2 Blockchain",
        soneiumAria: "Visit official Soneium website (opens in a new tab)",
        terms: "Terms & Conditions",
        privacy: "Privacy Policy",
        disclaimer: "Disclaimer",
      },
      legal: {
        modalClose: "Close",
        openFullPage: "Open full page →",
        badge: "Legal Framework & Protocol",
        terms: {
          title: "Terms of Service",
          lastUpdated: "Last updated: November 2026",
          sections: [
            {
              heading: "1. Decentralized Protocol & Acceptance",
              content:
                "BlockMaker is a decentralized web interface facilitating interaction with autonomous Smart Contracts deployed on the Soneium L2 network. By accessing this platform, connecting your Web3 wallet, or utilizing our services, you agree to be bound by these Terms of Service.",
            },
            {
              heading: "2. Non-Custodial Architecture & Wallets",
              content:
                "BlockMaker operates under a strictly non-custodial model. At no point do we custody, possess, or have access to your private keys, seed phrases, or digital assets. You are solely and exclusively responsible for securing your wallet and authorizing every on-chain transaction.",
            },
            {
              heading: "3. Immutable IPFS Storage via Pinata",
              content:
                "3D design files (.stl, .3mf) and associated metadata are stored and distributed across the InterPlanetary File System (IPFS) utilizing cloud pinning infrastructure (such as Pinata). Once confirmed on Soneium, cryptographic content identifiers (CIDs) are permanently bound to the token, preventing centralized censorship or deletion.",
            },
            {
              heading: "4. Transactions, Fees & External Fiat Gateways",
              content:
                "Cryptocurrency transactions are irreversible by blockchain design. For users purchasing licenses via traditional payment methods (credit cards), transactions are handled exclusively by an external Merchant of Record (such as Paddle) under their own terms of service, billing, and KYC/AML compliance policies.",
            },
            {
              heading: "5. Intellectual Property & Creator Royalties",
              content:
                "Creators retain full intellectual property and moral rights to their designs. When tokenizing a model, the Royalty Engine encoded within the Smart Contracts guarantees that 97.5% of every transaction settles instantly to the creator's wallet, deducting only baseline Soneium network gas fees.",
            },
          ],
        },
        privacy: {
          title: "Privacy Policy",
          lastUpdated: "Last updated: December 2026",
          sections: [
            {
              heading: "1. Privacy-First Philosophy",
              content:
                "On BlockMaker, Web3 users can browse and interact using only their public wallet address without providing personal information. Users who choose to sign in with Google (via Supabase Auth) allow us to store only their user ID, display name, and avatar solely to manage their private profile and pending points. On the public Leaderboard, Web2 users without a linked wallet are displayed under an anonymized identifier (bm-xxxx...xxxx), never exposing their name or email address.",
            },
            {
              heading: "2. Public On-Chain Ledger Data",
              content:
                "All interactions with Smart Contracts on Soneium L2 generate transparent and immutable public records (wallet address, transaction hashes, token balances). This data is inherent to blockchain operation and accessible via any block explorer.",
            },
            {
              heading: "3. IPFS Network & Pinata",
              content:
                "3D models and metadata uploaded by artists are distributed to IPFS nodes via Pinata to maintain decentralized availability. We advise creators not to embed personal identifying data within design files or descriptions.",
            },
            {
              heading: "4. External Payment Gateways (Paddle)",
              content:
                "If executing transactions via fiat currency or credit cards, billing information is collected directly by our third-party Merchant of Record (Paddle). BlockMaker never inspects, processes, or retains credit card numbers or banking credentials.",
            },
            {
              heading: "5. Browser Local Storage",
              content:
                "We utilize standard client-side browser storage (localStorage) exclusively to preserve user interface preferences, such as your chosen language (ES/EN) or theme. We do not deploy third-party advertising or cross-site tracking cookies.",
            },
          ],
        },
        disclaimer: {
          title: "Disclaimer & Risk Disclosure",
          lastUpdated: "Last updated: November 2026",
          sections: [
            {
              heading: "1. Experimental Web3 Technology",
              content:
                "The BlockMaker protocol and Soneium smart contracts are provided on an 'as-is' and 'as-available' basis. Blockchain interaction entails inherent risks including software defects, network congestion, chain reorganizations, and smart contract execution anomalies.",
            },
            {
              heading: "2. No Financial Advice",
              content:
                "No materials presented across this landing page, the DApp interface, or the Whitepaper constitute financial, legal, or investment advice. Acquisition and ownership of digital assets carry risks of financial loss.",
            },
            {
              heading: "3. Fabrication & 3D Printing Responsibility",
              content:
                "BlockMaker operates as a licensing protocol for digital assets. We do not physically manufacture items, nor do we certify structural integrity, load-bearing tolerances, or suitability for mission-critical (medical, industrial, or safety) applications. The end-user or machine operator assumes all responsibility for slicer parameters, bed adhesion, material properties, and physical usage.",
            },
            {
              heading: "4. Irreversible Loss of Private Keys",
              content:
                "Due to our non-custodial architecture, BlockMaker holds no authority or mechanism to reset credentials, reverse transactions, or recover lost private keys or seed phrases.",
            },
          ],
        },
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // Idioma inicial por defecto en inglés
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

// Mantiene <html lang="..."> sincronizado con el idioma activo (SEO / accesibilidad)
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

export default i18n;
