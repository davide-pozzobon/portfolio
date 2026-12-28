// Progetti professionali (italiano). Ogni progetto è descritto UNA volta sola:
// i componenti (card e approfondimento) leggono da qui.
// Testi definitivi forniti da Davide (23/12/2026): non riformulare.
//
// Campi di ogni progetto:
//   id           identificativo del link diretto (…/portfolio/#id): minuscole, numeri, trattini.
//                Uguale in content/en/projects.js, nello stesso ordine
//   featured     true = tra i 4 in evidenza nella griglia; false = visibile con "Mostra altri N progetti"
//   title, category
//   summary      frase breve sulla card chiusa
//   image        immagine principale, unica per card e approfondimento
//   imageAlt     descrizione dell'immagine per chi non la vede
//   kpis         1-4 indicatori { value, label }: la card mostra i primi (cardKpiCount).
//                Migliaia con il punto in italiano (1.200.000), con la virgola in inglese (1,200,000)
//   story        testi dell'approfondimento (sfida, obiettivi, contributo, soluzione).
//                Ogni testo può essere anche un elenco puntato: [{ label, text }]
//   tags         competenze e strumenti
//
// Aziende e clienti sempre anonimi; ammessi solo i nomi di software e associazioni di categoria
// presenti nei testi approvati (requisiti §1.2).

// Immagini 16:9, una per progetto. Nome del file: numero + id. Se l'immagine contiene testo da tradurre
// ci sono due file: -ita qui, -eng in content/en/projects.js.
import invoiceAutomationImage from '../../assets/images/projects/01-invoice-automation.webp';
import aiProductContentImage from '../../assets/images/projects/02-ai-product-content.webp';
import customCrmImage from '../../assets/images/projects/03-custom-crm.webp';
import processReviewImage from '../../assets/images/projects/04-process-review.webp';
import welfarePlatformImage from '../../assets/images/projects/05-welfare-platform.webp';
import marketplaceImage from '../../assets/images/projects/06-marketplace-ita.webp';
import helpDeskHubImage from '../../assets/images/projects/07-help-desk-hub.webp';
import arxivarImage from '../../assets/images/projects/08-arxivar.webp';
import aiAssistantImage from '../../assets/images/projects/09-ai-assistant.webp';
import supplyChainImage from '../../assets/images/projects/10-supply-chain.webp';
import trainingImage from '../../assets/images/projects/11-training.webp';
import fundedInnovationImage from '../../assets/images/projects/12-funded-innovation-ita.webp';
import dashboardsImage from '../../assets/images/projects/13-dashboards.webp';
import itInfrastructureImage from '../../assets/images/projects/14-it-infrastructure.webp';
import welfareConsultingImage from '../../assets/images/projects/15-welfare-consulting.webp';

export const projectsSection = {
  id: 'progetti',
  title: 'Progetti professionali',
  subtitle: 'Problemi reali. Soluzioni. Risultati.',
  icon: 'rocket',
  cardKpiCount: 2,
  labels: {
    explore: 'Esplora il progetto',
    caseStudy: 'Case study',
    // count = progetti in più rispetto a quelli in evidenza (calcolato dai dati)
    showAll: (count) => (count === 1 ? 'Mostra un altro progetto' : `Mostra altri ${count} progetti`),
    showLess: 'Mostra meno',
    collapse: 'Riduci finestra',
    close: 'Chiudi approfondimento',
    kpis: 'Indicatori principali',
    tags: 'Competenze e strumenti',
  },
  storyBlocks: [
    { key: 'challenge', title: 'Sfida', icon: 'target' },
    { key: 'goals', title: 'Obiettivi', icon: 'flag' },
    { key: 'contribution', title: 'Il mio contributo', icon: 'user' },
    { key: 'solution', title: 'Soluzione', icon: 'blocks' },
  ],
};

export const projects = [
  {
    id: 'invoice-automation',
    featured: true,
    title: 'Invoice Automation: dalla fattura al pagamento senza passaggi manuali',
    category: 'Automazione dei processi',
    summary: 'Automazione del ciclo attivo e passivo tra piattaforma web ed ERP.',
    image: invoiceAutomationImage,
    imageAlt: 'Fatture viola in disordine entrano in uno scanner nero ed escono ordinate e approvate',
    kpis: [
      { value: '220/giorno', label: 'fatture passive registrate in automatico' },
      { value: '90%', label: 'fatture passive senza intervento manuale' },
      { value: '2.000/mese', label: 'fatture attive emesse in automatico' },
      { value: '2 su 3', label: 'persone riassegnate ad attività a valore' },
    ],
    story: {
      challenge:
        'La contabilizzazione automatica registrava dati sbagliati e molte attività si facevano a mano: errori, ritardi e controlli continui.',
      goals:
        'Fatture registrate ed emesse in automatico, pagamenti generati direttamente dalla piattaforma e importati in banca, meno lavoro manuale in amministrazione.',
      contribution:
        'Analisi dei processi contabili, raccolta requisiti, definizione delle regole di contabilizzazione, elaborazione dell’analisi funzionale per lo sviluppo dei nuovi processi, coordinamento con lo sviluppo, test e collaudo.',
      solution:
        "Contabilizzazione automatica delle fatture passive, emissione automatica delle fatture attive, generazione e invio dei pagamenti dal web, tutto integrato con l'ERP.",
    },
    tags: ['Analisi dei processi', 'Contabilità', 'Integrazione Web-ERP', 'AS400', 'PHP'],
  },
  {
    id: 'ai-product-content',
    featured: true,
    title: "Arricchimento automatico di schede prodotto con l'AI",
    category: 'Intelligenza artificiale',
    summary: "L'AI scrive le schede prodotto che, verificate e validate, vengono archiviate nel PIM e pubblicate.",
    image: aiProductContentImage,
    imageAlt: 'Un braccio robotico dipinge la scheda prodotto di una borsa viola',
    kpis: [
      { value: '18 min → 12 sec', label: 'tempo per scheda' },
      { value: '90×', label: 'schede nello stesso tempo' },
    ],
    story: {
      challenge:
        'Acquisire i dati poveri e grezzi dei prodotti da piccoli negozianti e arricchirli con efficienza e in automatico. Coinvolgere del personale a tale scopo sarebbe stato lento e costoso.',
      goals:
        'Generare in automatico descrizioni e attributi, mantenendo il controllo di qualità umano.',
      contribution:
        'Ricerca delle soluzioni, scouting e selezione del fornitore PIM (3 candidati valutati), definizione del processo, albero delle categorie e attributi, regole per il contenuto delle schede, addestramento dell’agente AI, flusso di verifica, integrazione per salvataggio dati nel PIM.',
      solution:
        "Processo in cui l'AI arricchisce la scheda, un operatore la verifica e la approva, e il risultato viene salvato nel PIM integrato.",
    },
    tags: ['AI generativa', 'Human-in-the-loop', 'PIM', 'E-commerce', 'Agile / Scrum'],
  },
  {
    id: 'custom-crm',
    featured: true,
    title: 'CRM Custom: tre sistemi in uno',
    category: 'CRM e integrazione di sistemi',
    summary: 'CRM, ERP e centralino telefonico collegati: ogni informazione in un unico posto.',
    image: customCrmImage,
    imageAlt: 'Un grande cubo CRM collegato a ERP, telefono e altri sistemi',
    kpis: [
      { value: '21', label: 'processi digitalizzati' },
      { value: '46', label: 'persone formate' },
      { value: '8', label: 'referenti di 4 fornitori coordinati' },
    ],
    story: {
      challenge:
        'Processi dell’azienda gestiti su strumenti separati, molti passaggi manuali, poca visibilità sui dati, comunicazioni inefficaci con metodi e strumenti diversi.',
      goals:
        'Un CRM costruito sui processi reali, collegato a gestionale e centralino.',
      contribution:
        'Scouting e selezione del fornitore CRM (2 candidati valutati), analisi dei processi per funzione aziendale, definizione di come personalizzare il CRM, progettazione delle integrazioni e delle dashboard, coordinamento stakeholder, test e collaudo, formazione.',
      solution:
        'Inserimento dati su misura per funzione, fatturazione automatica, integrazione CRM - Zucchetti AGO Infinity - Wildix, dashboard di controllo di gestione, pratiche varie e scadenze documentali con avvisi automatici, acquisizione clienti con documenti precompilati.',
    },
    tags: [
      'CRM Dynamics 365',
      'Zucchetti AGO Infinity',
      'Wildix',
      'Dashboard',
      'Digitalizzazione dei processi',
      'Coordinamento stakeholder',
      'Formazione',
    ],
  },
  {
    id: 'process-review',
    featured: true,
    title: 'Process Review Project: acquisizione di azienda',
    category: 'Process Improvement',
    summary: "Un'azienda appena acquisita, portata su processi ed ERP del gruppo in 4 mesi.",
    image: processReviewImage,
    imageAlt: 'Edificio aziendale in sezione, attraversato da linee luminose che rappresentano i processi',
    kpis: [
      { value: '4 mesi', label: "per sostituire l'ERP" },
      { value: '100%', label: 'del personale formato' },
    ],
    story: {
      challenge:
        "Integrare un'azienda retail appena acquisita (22 dipendenti) nei processi amministrativi, organizzativi e gestione del personale. Identificare il contenuto di magazzino e valorizzarlo; rendere i dati accessibili al controllo di gestione.",
      goals:
        "Capire come lavorava l'azienda, ridefinire i processi secondo gli standard di gruppo e sostituire l’ERP in 4 mesi.",
      contribution:
        'Audit interni e mappatura dei processi, ridefinizione del modo di lavorare, guida della migrazione ERP, analisi di magazzino, formazione del personale, realizzazione di dashboard per il controllo di gestione.',
      solution:
        "Sostituzione dell'ERP (da Sistemi ad AS400) con attivazione dei moduli magazzino, acquisti, vendite, piano dei conti, gestione articoli e anagrafiche; supporto su logistica e HR.",
    },
    tags: [
      'Process mapping',
      'Change management',
      'Migrazione ERP',
      'AS400',
      'Controllo di gestione',
      'Formazione',
    ],
  },
  {
    id: 'welfare-platform',
    featured: false,
    title: 'Nuova versione della Piattaforma Welfare e integrazione con ERP',
    category: 'Digital Transformation',
    summary: 'Sito web e gestionale finalmente allineati: i dati passano da soli, senza doppi inserimenti.',
    image: welfarePlatformImage,
    imageAlt: 'Persone che camminano in un tunnel di vetro tra il blocco WELFARE e il blocco ERP',
    kpis: [
      { value: '25.000', label: 'anagrafiche migrate' },
      { value: '1.200.000', label: 'spese migrate' },
      { value: '6 mesi', label: "dall'analisi al rilascio" },
    ],
    story: {
      challenge:
        "La vecchia piattaforma web e l'ERP non dialogavano. I piani welfare si caricavano con strumenti limitati e i singoli acquisti non avevano una gestione dedicata.",
      goals:
        "Rilasciare la nuova piattaforma, integrarla con l'ERP e migrarvi i dati senza interrompere il servizio.",
      contribution:
        'Raccolta requisiti, analisi funzionale, definizione delle regole di integrazione e di migrazione, test e collaudo, supporto al rilascio.',
      solution:
        "Nuova piattaforma web integrata con l'ERP. Migrazione di anagrafiche e spese welfare. Nuovo backend per caricare sia i piani duraturi sia i singoli acquisti (prima non esisteva).",
    },
    tags: ['Analisi funzionale', 'Integrazione Web-ERP', 'Migrazione dati', 'SQL', 'PHP', 'AS400', 'Excel'],
  },
  {
    id: 'marketplace',
    featured: false,
    title: 'Da piattaforma a marketplace: integrazione con altre piattaforme web',
    category: 'Integrazione di sistemi',
    summary: 'Viaggi e pacchetti sanitari dei partner, acquistabili direttamente con il credito welfare.',
    image: marketplaceImage,
    imageAlt: 'Distributore automatico con i pulsanti Viaggi, Salute, Sport, Istruzione e Previdenza',
    kpis: [
      { value: '7', label: 'piattaforme partner integrate' },
      { value: '5.000+', label: 'offerte aggiuntive disponibili' },
    ],
    story: {
      challenge:
        "Ampliare l'offerta ai clienti integrando nuove piattaforme specializzate.",
      goals:
        'Integrarsi con piattaforme esterne e rendere automatico lo scambio dati, senza gestire a mano offerte e disponibilità.',
      contribution:
        'Analisi delle piattaforme dei partner, requisiti di integrazione, coordinamento con i fornitori esterni, test e collaudo.',
      solution:
        'Integrazione con più piattaforme esterne di pacchetti viaggio e sanitari. Le offerte dei partner sono disponibili dentro la piattaforma.',
    },
    tags: ['Requisiti di integrazione', 'Integrazione API', 'Gestione fornitori'],
  },
  {
    id: 'help-desk-hub',
    featured: false,
    title: "Hub Web per l'help desk: ticketing clienti, affiliazione fornitori e gestione pratiche welfare",
    category: 'Business Applications',
    summary: 'Ticket, pratiche e fornitori in un unico strumento, costruito sulle esigenze del back office.',
    image: helpDeskHubImage,
    imageAlt: "Cubo nero con l'insegna HELP DESK e operatori in cuffia al lavoro",
    kpis: [
      { value: '12.000+', label: 'ticket gestiti al mese' },
      { value: '-58%', label: 'tempo medio di gestione ticket' },
      { value: '1.800+', label: 'pratiche viaggio al mese' },
      { value: '5', label: 'strumenti sostituiti da uno' },
    ],
    story: {
      challenge:
        'Richieste di assistenza e pratiche di agenzia viaggi gestite senza uno strumento adatto: poca tracciabilità e informazioni sparse.',
      goals:
        "Un unico backend web, su misura, per seguire ogni richiesta dall'apertura alla chiusura.",
      contribution:
        'Analisi dei processi di back office, raccolta requisiti, analisi funzionale, test e collaudo, formazione del personale.',
      solution:
        'Backend custom per il back office: ticket di assistenza clienti, convenzionamento dei fornitori con caricamento dei loro servizi, gestione pratiche caricate (richieste di convenzionamento, pratiche di agenzia viaggi, approvazione dei rimborsi, ecc.). Nessun applicativo esterno.',
    },
    tags: ['Analisi dei processi', 'Ticketing', 'Sviluppo custom', 'PHP'],
  },
  {
    id: 'arxivar',
    featured: false,
    title: 'ARXivar: disegno dei processi, definizione classi documentali e permessi',
    category: 'Gestione documentale',
    summary: 'Ogni documento sa da chi passare, cosa serve e dove finire.',
    image: arxivarImage,
    imageAlt: "Documenti viola che passano da una postazione di lavoro all'altra fino all'archivio",
    kpis: [
      { value: '11', label: 'flussi documentali digitalizzati' },
      { value: '46', label: 'classi documentali definite' },
      { value: '15', label: 'utenti abilitati e formati' },
    ],
    story: {
      challenge:
        'Documenti lavorati da più persone, in sequenza o in parallelo, poi inviati al cliente o archiviati. Il passaggio di mano era manuale e poco tracciabile.',
      goals:
        'Digitalizzare i flussi documentali, con passaggi chiari, accessi controllati e archiviazione ordinata; introdurre la firma digitale e integrare alcuni step del workflow con la piattaforma web.',
      contribution:
        'Definizione dei processi, disegno dei flussi, configurazione di ARXivar: classi documentali, attributi dei documenti, permessi, workflow.',
      solution:
        'Flussi documentali in ARXivar con attività assegnate a ogni ruolo, invio al cliente (con eventuale gestione della firma digitale) e archiviazione automatica. Alcuni workflow partono direttamente dalla Piattaforma Web o ci transitano per alcuni step.',
    },
    tags: [
      'Process design',
      'Gestione documentale',
      'Firma digitale',
      'ARXivar',
      'Workflow',
      'Integrazione Web-Software',
    ],
  },
  {
    id: 'ai-assistant',
    featured: false,
    title: "Assistente AI per l'e-commerce collegato ai dati della piattaforma",
    category: 'Intelligenza artificiale',
    summary: 'I clienti trovano risposta subito, a qualsiasi ora, con dati sempre aggiornati.',
    image: aiAssistantImage,
    imageAlt: 'Robot sorridente con le cuffie che saluta, accanto a un fumetto di chat',
    kpis: [
      { value: '32%', label: 'delle domande totali risolte senza operatore' },
      { value: '24/7', label: 'assistenza disponibile' },
    ],
    story: {
      challenge:
        'Risolvere le domande di primo livello dei clienti senza l’intervento di un operatore.',
      goals:
        'Dare ai clienti risposte immediate e corrette, tramite chat AI (non un chatbot a risposte preimpostate), utilizzando anche dati presenti nelle tabelle della piattaforma.',
      contribution:
        "Raccolta requisiti, preparazione delle istruzioni e delle informazioni per l'agente AI, definizione dei dati a cui accede, test e collaudo.",
      solution:
        'Chat integrata nella piattaforma web, collegata a un agente AI che legge le informazioni dal database.',
    },
    tags: ['AI generativa', 'Agenti AI', 'Integrazione Web-database', 'Prompt design'],
  },
  {
    id: 'supply-chain',
    featured: false,
    title: 'Supply Chain E-commerce',
    category: 'Logistica ed ERP',
    summary: "Dall'ordine online alla spedizione, ogni passaggio collegato all'ERP.",
    image: supplyChainImage,
    imageAlt: 'Magazzino con scaffali, scatole arancioni, muletti viola e robot al lavoro',
    kpis: [
      { value: '4', label: 'sistemi collegati: web, ERP, due corrieri' },
    ],
    story: {
      challenge:
        "L'e-commerce partiva da zero: logistica, magazzino e spedizioni erano da definire.",
      goals:
        "Collegare ordini, magazzino e corrieri in un unico flusso, gestito nell'ERP.",
      contribution:
        "Ricerca e raccolta requisiti per la logistica, analisi funzionale, integrazione della piattaforma web con due corrieri e con l'ERP, analisi della gestione dei resi, configurazione del magazzino in ERP, analisi di fattibilità per un magazzino automatizzato.",
      solution:
        "Integrazione con due corrieri per le spedizioni e la gestione dei resi. Gestione del magazzino nell'ERP. Studio di fattibilità per l'integrazione con un magazzino automatizzato. Progetto completato e pronto per l'avvio.",
    },
    tags: [
      'Analisi dei processi logistici',
      'Normativa europea sui resi',
      'Integrazione corrieri',
      'Gestione magazzino',
      'ERP',
      'AS400',
    ],
  },
  {
    id: 'training',
    featured: false,
    title: 'Formazione di oltre 100 professionisti: consulenti del lavoro, commercialisti e associazioni di categoria',
    category: 'Formazione',
    summary: 'Il welfare aziendale spiegato a chi lo propone ogni giorno alle aziende.',
    image: trainingImage,
    imageAlt: "Formatore in un'aula ad anfiteatro piena, davanti a uno schermo con la scritta WELFARE",
    kpis: [
      { value: '100+', label: 'professionisti formati' },
      { value: '52', label: 'sedi di associazioni di categoria formate' },
      { value: '1.500+', label: 'ore di docenza erogate' },
    ],
    story: {
      challenge:
        'Formare professionisti sulla normativa welfare e sulla progettazione di piani welfare.',
      goals:
        'Far diventare i partecipanti al corso punti di riferimento sul welfare per i loro clienti.',
      contribution:
        'Progettazione ed erogazione dei corsi, coordinamento dei corsi e dei docenti, formazione di professionisti esterni, formazione del personale interno.',
      solution:
        'Corsi per oltre 100 professionisti tra consulenti del lavoro e commercialisti, un progetto con 41 sedi Confartigianato e tutte le Confcommercio venete (più altre associazioni di categoria).',
    },
    tags: ['Formazione', 'Public speaking', 'Gestione della relazione', 'Leadership', 'Welfare aziendale'],
  },
  {
    id: 'funded-innovation',
    featured: false,
    title: 'Gestione di progetti di innovazione finanziati: oltre 600.000 € ottenuti',
    category: 'Project Management',
    summary: 'Una parte dei costi di innovazione recuperata grazie alle agevolazioni fiscali.',
    image: fundedInnovationImage,
    imageAlt: 'Salvadanaio nero con circuiti e la scritta R&S, in cui cadono monete in euro',
    kpis: [
      { value: '600.000+ €', label: 'agevolazioni fiscali ottenute' },
      { value: '7', label: 'progetti tra R&S, Formazione 4.0, Patent Box' },
    ],
    story: {
      challenge:
        "I progetti di innovazione dell'azienda avevano diritto ad agevolazioni fiscali, ma servivano documentazione tecnica, riepilogo dei costi e una gestione completa per ottenerle.",
      goals:
        'Ottenere le agevolazioni fiscali previste per R&S, Formazione 4.0 e Patent Box.',
      contribution:
        "Gestione dell'intero progetto con l’affiancamento di un fornitore esterno, stesura delle relazioni tecniche, raccolta della documentazione e coordinamento delle risorse necessarie.",
      solution:
        'Progetti di R&S, Formazione 4.0 e Patent Box presentati e finanziati.',
    },
    tags: ['Project management', 'Relazioni tecniche', 'Finanza agevolata', 'Gestione fornitori'],
  },
  {
    id: 'dashboards',
    featured: false,
    title: 'Dashboard e gestione dati per il controllo di gestione',
    category: 'Analisi dei dati',
    summary: "Conti e attività dell'azienda sotto controllo, con dati aggiornati in automatico.",
    image: dashboardsImage,
    imageAlt: "Dati da ERP, CRM, web ed Excel che confluiscono in un'unica dashboard",
    kpis: [
      { value: '12', label: 'dashboard realizzate' },
      { value: '48', label: 'tabelle e conti contabili collegati' },
    ],
    story: {
      challenge:
        "Dopo gli errori dei programmi automatici riscontrati in contabilità, c'era la necessità di tenere monitorate le registrazioni nell'ERP e le operazioni svolte nella piattaforma web. Inoltre, servivano prospetti per prendere decisioni finanziarie: mancava completamente uno strumento per il controllo di gestione.",
      goals:
        'Verificare il corretto andamento della contabilità e dare alla direzione dati affidabili per decidere.',
      contribution:
        'Introduzione della contabilità analitica (in un secondo momento, della contabilità per divisioni), scelta dei conti e degli indicatori da monitorare, analisi delle fonti dati (database web e ERP), definizione e collaudo delle dashboard nella piattaforma web.',
      solution:
        'Dashboard di monitoraggio dei principali conti contabili e delle attività della piattaforma e dashboard per il controllo di gestione.',
    },
    tags: [
      'Controllo di gestione',
      'Contabilità analitica',
      'Contabilità per divisioni',
      'Analisi dati',
      'Definizione KPI',
    ],
  },
  {
    id: 'it-infrastructure',
    featured: false,
    title: 'Efficientamento infrastruttura: cloud, rete, parco macchine, centralino, mail e gestione documenti',
    category: 'Infrastruttura IT',
    summary: "Riorganizzazione dell'infrastruttura informatica per eliminare i costi superflui e renderla scalabile nel tempo.",
    image: itInfrastructureImage,
    imageAlt: 'Groviglio di server, computer, telefoni, stampanti ed email',
    kpis: [
      { value: '79', label: 'dispositivi migrati in Entra ID' },
      { value: '6', label: 'sedi con la stessa configurazione' },
      { value: '22', label: 'macchine virtuali locali dismesse' },
      { value: '3.000.000+', label: 'documenti migrati in SharePoint' },
    ],
    story: {
      challenge:
        "Sanare i problemi dell'infrastruttura esistente, disorganizzata e con costi superflui, e renderla scalabile per evitare lunghe attese nell'apertura di nuove sedi.",
      goals:
        'Spostare i servizi, le utenze e la documentazione archiviata in cloud; efficientare la gestione delle licenze mail, centralino e software utilizzati; rinnovare il parco macchine (PC e stampanti); definire uno standard da applicare a ogni nuova sede.',
      contribution:
        'Analisi della situazione esistente, definizione degli standard per PC e stampanti, sostituzione e configurazione delle nuove macchine, gestione delle licenze e del tenant Microsoft, coordinamento della migrazione dei servizi dal server locale al cloud, migrazione dei documenti dal server locale a SharePoint, ricerca, valutazione e coordinamento dei 5 fornitori (stampanti, connettività, dotazioni informatiche).',
      solution:
        'Servizi migrati in cloud, dispositivi in Microsoft Entra ID, documenti in SharePoint (1,2 TB), hardware ottimizzato e sostituito, configurazione standard per PC e stampanti.',
    },
    tags: [
      'Tenant Microsoft',
      'Microsoft Entra ID',
      'SharePoint',
      'Outlook',
      'Centralino Wildix',
      'Migrazione cloud',
      'Gestione fornitori',
      'Standardizzazione dei processi IT',
      'Configurazione PC',
    ],
  },
  {
    id: 'welfare-consulting',
    featured: false,
    title: 'Consulenza welfare: regolamenti aziendali e affiancamento negli accordi sindacali',
    category: 'Consulenza',
    summary: "Piani welfare su misura: dall'analisi delle esigenze alla formazione dei dipendenti.",
    image: welfareConsultingImage,
    imageAlt: 'Sarto che prende le misure a una giacca con la scritta WELFARE',
    kpis: [
      { value: '92', label: 'piani welfare attivati' },
      { value: '3.254', label: 'dipendenti coinvolti' },
      { value: '3.000.000+ €', label: 'crediti welfare gestiti' },
    ],
    story: {
      challenge:
        'Per attivare un piano welfare, le aziende clienti dovevano fare un’analisi delle loro esigenze, definire il piano in un regolamento o in un accordo sindacale e formare i dipendenti sulle modalità di utilizzo.',
      goals:
        'Dare a ogni azienda un piano welfare conforme alla normativa e adatto alle sue esigenze.',
      contribution:
        "Analisi delle esigenze dell'azienda, stesura dei regolamenti, affiancamento negli incontri con i sindacati, formazione dei dipendenti sulle modalità di utilizzo.",
      solution:
        'Attivazione di piani di welfare con regolamenti aziendali o accordi sindacali.',
    },
    tags: [
      'Normativa welfare',
      'Stesura di regolamenti',
      'Relazioni sindacali',
      'Consulenza alle aziende',
      'Formazione',
    ],
  },
];
