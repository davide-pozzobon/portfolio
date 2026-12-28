// Professional projects (English). Final texts provided by Davide on 23/12/2026: do not rephrase.
// Same structure, ids and order as content/it/projects.js: see the notes there.

import invoiceAutomationImage from '../../assets/images/projects/01-invoice-automation.webp';
import aiProductContentImage from '../../assets/images/projects/02-ai-product-content.webp';
import customCrmImage from '../../assets/images/projects/03-custom-crm.webp';
import processReviewImage from '../../assets/images/projects/04-process-review.webp';
import welfarePlatformImage from '../../assets/images/projects/05-welfare-platform.webp';
import marketplaceImage from '../../assets/images/projects/06-marketplace-eng.webp';
import helpDeskHubImage from '../../assets/images/projects/07-help-desk-hub.webp';
import arxivarImage from '../../assets/images/projects/08-arxivar.webp';
import aiAssistantImage from '../../assets/images/projects/09-ai-assistant.webp';
import supplyChainImage from '../../assets/images/projects/10-supply-chain.webp';
import trainingImage from '../../assets/images/projects/11-training.webp';
import fundedInnovationImage from '../../assets/images/projects/12-funded-innovation-eng.webp';
import dashboardsImage from '../../assets/images/projects/13-dashboards.webp';
import itInfrastructureImage from '../../assets/images/projects/14-it-infrastructure.webp';
import welfareConsultingImage from '../../assets/images/projects/15-welfare-consulting.webp';

export const projectsSection = {
  id: 'progetti', // the section id does not change with the language
  title: 'Professional Projects',
  subtitle: 'Real problems. Solutions. Results.',
  icon: 'rocket',
  cardKpiCount: 2,
  labels: {
    explore: 'Explore the project',
    caseStudy: 'Case study',
    showAll: (count) => (count === 1 ? 'Show one more project' : `Show ${count} more projects`),
    showLess: 'Show less',
    collapse: 'Collapse',
    close: 'Close details',
    kpis: 'Key metrics',
    tags: 'Skills and Tools',
  },
  storyBlocks: [
    { key: 'challenge', title: 'Challenge', icon: 'target' },
    { key: 'goals', title: 'Objectives', icon: 'flag' },
    { key: 'contribution', title: 'My Contribution', icon: 'user' },
    { key: 'solution', title: 'Solution', icon: 'blocks' },
  ],
};

export const projects = [
  {
    id: 'invoice-automation',
    featured: true,
    title: 'Invoice Automation: From Invoice to Payment Without Manual Intervention',
    category: 'Process Automation',
    summary: 'Automating accounts receivable and accounts payable processes across the web platform and ERP.',
    image: invoiceAutomationImage,
    imageAlt: 'Scattered purple invoices enter a black scanner and come out sorted and approved',
    kpis: [
      { value: '220/day', label: 'supplier invoices posted automatically' },
      { value: '90%', label: 'supplier invoices processed without manual intervention' },
      { value: '2,000/month', label: 'customer invoices issued automatically' },
      { value: '2 out of 3', label: 'staff members reassigned to higher-value activities' },
    ],
    story: {
      challenge:
        'Automated accounting routines were posting incorrect data, while many activities still required manual intervention, leading to errors, delays and ongoing checks.',
      goals:
        'Automate invoice posting and issuance, generate payments directly from the platform for import into the banking system, and reduce the administrative team’s manual workload.',
      contribution:
        'Analyzed accounting processes, gathered business requirements, defined accounting posting rules, prepared functional specifications for the development of new processes, coordinated with the development team, and performed functional and acceptance testing.',
      solution:
        'Automated posting of supplier invoices, automated issuance of customer invoices, and generation and submission of payments from the web platform, all integrated with the ERP.',
    },
    tags: ['Process analysis', 'Accounting', 'Web-to-ERP integration', 'AS/400', 'PHP'],
  },
  {
    id: 'ai-product-content',
    featured: true,
    title: 'AI-Powered Product Content Enrichment',
    category: 'Artificial Intelligence',
    summary: 'AI generates product listings, which are reviewed and approved before being stored in the PIM system and published.',
    image: aiProductContentImage,
    imageAlt: 'A robotic arm paints the product page of a purple bag',
    kpis: [
      { value: '18 min → 12 sec', label: 'time per product listing' },
      { value: '90×', label: 'product listings in the same amount of time' },
    ],
    story: {
      challenge:
        'Capture sparse, raw product data from small retailers and enrich it efficiently and automatically. Assigning staff to this task would have been slow and costly.',
      goals:
        'Generate product descriptions and attributes automatically while retaining human quality control.',
      contribution:
        'Researched available solutions, shortlisted and selected the PIM vendor (3 candidates evaluated), defined the process, category taxonomy, product attributes and content rules, trained the AI agent, designed the review workflow, and defined the integration for storing data in the PIM system.',
      solution:
        'A workflow in which AI enriches product listings, an operator reviews and approves them, and the final content is saved in the integrated PIM system.',
    },
    tags: ['Generative AI', 'Human-in-the-loop', 'PIM', 'E-commerce', 'Agile / Scrum'],
  },
  {
    id: 'custom-crm',
    featured: true,
    title: 'Customized CRM: Three Systems in One',
    category: 'CRM and Systems Integration',
    summary: 'CRM, ERP and telephony integrated, bringing information together in one place.',
    image: customCrmImage,
    imageAlt: 'A large CRM cube connected to the ERP, the phone system and other systems',
    kpis: [
      { value: '21', label: 'processes digitized' },
      { value: '46', label: 'people trained' },
      { value: '8', label: 'contacts at 4 vendors coordinated' },
    ],
    story: {
      challenge:
        'Business processes were managed using disconnected tools, with numerous manual steps, limited data visibility and ineffective communication across different channels and systems.',
      goals:
        'Implement a CRM tailored to actual business processes and integrated with the ERP and telephony system.',
      contribution:
        'Shortlisted and selected the CRM vendor (2 candidates evaluated), analyzed processes by business function, defined CRM customization requirements, designed integrations and dashboards, coordinated stakeholders, performed functional and acceptance testing, and delivered training.',
      solution:
        'Role-specific data entry, automated invoicing, integration between CRM, Zucchetti AGO Infinity and Wildix, management reporting dashboards, case management and document expiry tracking with automated alerts, and customer onboarding with pre-populated documents.',
    },
    tags: [
      'Dynamics 365 CRM',
      'Zucchetti AGO Infinity',
      'Wildix',
      'Dashboards',
      'Process digitization',
      'Stakeholder coordination',
      'Training',
    ],
  },
  {
    id: 'process-review',
    featured: true,
    title: 'Process Review Project: Company Acquisition',
    category: 'Process Improvement',
    summary: 'A newly acquired company brought in line with the group’s processes and ERP within 4 months.',
    image: processReviewImage,
    imageAlt: 'Cutaway office building with glowing lines representing its processes',
    kpis: [
      { value: '4 months', label: 'to replace the ERP' },
      { value: '100%', label: 'of staff trained' },
    ],
    story: {
      challenge:
        'Integrate a newly acquired retail business (22 employees) into the group’s administrative, organizational and HR processes. Identify and value inventory and make data available for management reporting.',
      goals:
        'Understand the company’s existing operations, redesign its processes in line with group standards, and replace the ERP within 4 months.',
      contribution:
        'Conducted internal audits and process mapping, redesigned ways of working, led the ERP migration, analyzed inventory, trained staff, and developed management reporting dashboards.',
      solution:
        'ERP replacement (from Sistemi to AS/400), with the rollout of inventory, procurement, sales, chart of accounts, item management and master data modules; support for logistics and HR.',
    },
    tags: [
      'Process mapping',
      'Change management',
      'ERP migration',
      'AS/400',
      'Management reporting and controlling',
      'Training',
    ],
  },
  {
    id: 'welfare-platform',
    featured: false,
    title: 'New Employee Benefits Platform and ERP Integration',
    category: 'Digital Transformation',
    summary: 'The web platform and ERP are aligned: data flows automatically, eliminating duplicate data entry.',
    image: welfarePlatformImage,
    imageAlt: 'People walking through a glass tunnel between the WELFARE and ERP blocks',
    kpis: [
      { value: '25,000', label: 'master data records migrated' },
      { value: '1,200,000', label: 'expenditure records migrated' },
      { value: '6 months', label: 'from analysis to go-live' },
    ],
    story: {
      challenge:
        'The legacy web platform and ERP were not integrated. Employee benefits plans were uploaded using limited tools, and individual purchases had no dedicated management functionality.',
      goals:
        'Launch the new platform, integrate it with the ERP, and migrate data without interrupting service.',
      contribution:
        'Gathered business requirements, performed functional analysis, defined integration and migration rules, performed functional and acceptance testing, and supported the go-live.',
      solution:
        'New ERP-integrated web platform. Migration of master data and employee benefits expenditure records. A new back end for loading both ongoing benefits plans and individual purchases (previously unsupported).',
    },
    tags: [
      'Functional analysis',
      'Web-to-ERP integration',
      'Data migration',
      'SQL',
      'PHP',
      'AS/400',
      'Excel',
    ],
  },
  {
    id: 'marketplace',
    featured: false,
    title: 'From Platform to Marketplace: Integration with External Web Platforms',
    category: 'Systems Integration',
    summary: 'Customers can purchase partners’ travel and healthcare packages directly using their employee benefits credit.',
    image: marketplaceImage,
    imageAlt: 'Vending machine with Travel, Healthcare, Sports, Education and Pension buttons',
    kpis: [
      { value: '7', label: 'partner platforms integrated' },
      { value: '5,000+', label: 'additional offers available' },
    ],
    story: {
      challenge:
        'Expand the range of services available to customers by integrating new specialized platforms.',
      goals:
        'Integrate external platforms and automate data exchange, eliminating the need to manually manage offers and availability.',
      contribution:
        'Analyzed partner platforms, defined integration requirements, coordinated with external vendors, and performed functional and acceptance testing.',
      solution:
        'Integration with multiple external travel and healthcare package platforms. Partner offers are available directly within the platform.',
    },
    tags: ['Integration requirements', 'API integration', 'Vendor management'],
  },
  {
    id: 'help-desk-hub',
    featured: false,
    title: 'Web-Based Help Desk Hub: Customer Ticketing, Supplier Onboarding and Employee Benefits Case Management',
    category: 'Business Applications',
    summary: 'Tickets, cases and suppliers managed in a single tool designed around back-office requirements.',
    image: helpDeskHubImage,
    imageAlt: 'Black cube with a HELP DESK sign and operators wearing headsets at work',
    kpis: [
      { value: '12,000+', label: 'tickets handled per month' },
      { value: '-58%', label: 'average ticket handling time' },
      { value: '1,800+', label: 'travel cases processed per month' },
      { value: '5', label: 'tools consolidated into one' },
    ],
    story: {
      challenge:
        'Customer support requests and travel agency cases were handled without a suitable system, resulting in limited traceability and fragmented information.',
      goals:
        'Develop a single, customized web back end to track every request from initiation to closure.',
      contribution:
        'Analyzed back-office processes, gathered business requirements, performed functional analysis, performed functional and acceptance testing, and trained staff.',
      solution:
        'Custom back end for back-office operations: customer support ticketing, supplier onboarding and service listing, and case management (supplier onboarding requests, travel agency cases, reimbursement approvals, etc.). No external application required.',
    },
    tags: ['Process analysis', 'Ticketing', 'Custom software development', 'PHP'],
  },
  {
    id: 'arxivar',
    featured: false,
    title: 'ARXivar: Process Design, Document Classification and Access Permissions',
    category: 'Document Management',
    summary: 'Every document knows who to go through, what it needs and where to end up.',
    image: arxivarImage,
    imageAlt: 'Purple documents moving from one workstation to the next and into a filing cabinet',
    kpis: [
      { value: '11', label: 'document workflows digitized' },
      { value: '46', label: 'document classes defined' },
      { value: '15', label: 'users enabled and trained' },
    ],
    story: {
      challenge:
        'Documents were processed by multiple people, sequentially or in parallel, before being sent to the customer or archived. Handoffs were manual and difficult to track.',
      goals:
        'Digitize document workflows, defining clear handoffs, controlled access and structured archiving; introduce digital signatures and integrate selected workflow steps with the web platform.',
      contribution:
        'Defined business processes, designed document workflows, and configured ARXivar, including document classes, document metadata, access permissions and workflows.',
      solution:
        'Document workflows in ARXivar with tasks assigned to specific roles, customer delivery (with digital signature management where required), and automated archiving. Some workflows are initiated directly from the web platform or interact with it at selected stages.',
    },
    tags: [
      'Process design',
      'Document management',
      'Digital signatures',
      'ARXivar',
      'Workflows',
      'Web-to-software integration',
    ],
  },
  {
    id: 'ai-assistant',
    featured: false,
    title: 'AI Assistant for E-commerce Integrated with Platform Data',
    category: 'Artificial Intelligence',
    summary: 'Customers receive immediate answers at any time, based on up-to-date data.',
    image: aiAssistantImage,
    imageAlt: 'Smiling robot with a headset waving next to a chat bubble',
    kpis: [
      { value: '32%', label: 'of all inquiries resolved without human intervention' },
      { value: '24/7', label: 'support availability' },
    ],
    story: {
      challenge:
        'Resolve first-level customer inquiries without requiring human support.',
      goals:
        'Provide customers with immediate, accurate responses through an AI-powered chat interface (rather than a rule-based chatbot with predefined responses), leveraging data from the platform’s database tables.',
      contribution:
        'Gathered business requirements, prepared instructions and knowledge for the AI agent, defined the data it could access, and performed functional and acceptance testing.',
      solution:
        'An embedded chat interface within the web platform, connected to an AI agent that retrieves information from the database.',
    },
    tags: ['Generative AI', 'AI agents', 'Web-to-database integration', 'Prompt design'],
  },
  {
    id: 'supply-chain',
    featured: false,
    title: 'E-commerce Supply Chain',
    category: 'Logistics and ERP',
    summary: 'From online order to shipment, every step is integrated with the ERP.',
    image: supplyChainImage,
    imageAlt: 'Warehouse with shelves, orange boxes, purple forklifts and robots at work',
    kpis: [
      { value: '4', label: 'systems integrated: web platform, ERP and two carriers' },
    ],
    story: {
      challenge:
        'The e-commerce operation was being built from scratch, with logistics, warehouse operations and shipping processes still to be defined.',
      goals:
        'Connect orders, warehouse operations and carriers in a single ERP-managed workflow.',
      contribution:
        'Researched and gathered logistics requirements, performed functional analysis, integrated the web platform with two carriers and the ERP, analyzed returns management, configured the warehouse in the ERP, and assessed the feasibility of an automated warehouse.',
      solution:
        'Integration with two carriers for shipping and returns management. Warehouse management within the ERP. Feasibility study for integration with an automated warehouse. Project completed and ready for launch.',
    },
    tags: [
      'Logistics process analysis',
      'European returns regulations',
      'Carrier integration',
      'Warehouse management',
      'ERP',
      'AS/400',
    ],
  },
  {
    id: 'training',
    featured: false,
    title: 'Training for Over 100 Professionals: Payroll and Employment Consultants, Accountants and Trade Associations',
    category: 'Training',
    summary: 'Employee benefits expertise for the professionals who advise companies on these programs every day.',
    image: trainingImage,
    imageAlt: 'Trainer in a full amphitheater in front of a screen reading WELFARE',
    kpis: [
      { value: '100+', label: 'professionals trained' },
      { value: '52', label: 'trade association branches trained' },
      { value: '1,500+', label: 'hours of instruction delivered' },
    ],
    story: {
      challenge:
        'Train professionals in employee benefits regulations and benefits plan design.',
      goals:
        'Equip course participants to become trusted employee benefits advisors for their clients.',
      contribution:
        'Designed and delivered training courses, coordinated training programs and instructors, trained external professionals, and delivered internal staff training.',
      solution:
        'Training courses for more than 100 professionals, including payroll and employment consultants and accountants; a project involving 41 Confartigianato branches and all Confcommercio branches in Veneto, as well as other trade associations.',
    },
    tags: ['Training', 'Public speaking', 'Relationship management', 'Leadership', 'Employee benefits'],
  },
  {
    id: 'funded-innovation',
    featured: false,
    title: 'Management of Funded Innovation Projects: Over €600,000 Secured',
    category: 'Project Management',
    summary: 'Recovering part of the company’s innovation costs through tax incentives.',
    image: fundedInnovationImage,
    imageAlt: 'Black piggy bank with circuits and the letters R&D, with euro coins dropping in',
    kpis: [
      { value: '€600,000+', label: 'in tax incentives secured' },
      { value: '7', label: 'projects across R&D, Training 4.0 and Patent Box' },
    ],
    story: {
      challenge:
        'The company’s innovation projects were eligible for tax incentives, but securing them required technical documentation, cost summaries and end-to-end project management.',
      goals:
        'Secure the tax incentives available for R&D, Training 4.0 and Patent Box.',
      contribution:
        'Managed the entire project with support from an external vendor, prepared technical reports, collected supporting documentation, and coordinated the required resources.',
      solution:
        'R&D, Training 4.0 and Patent Box projects submitted and funded.',
    },
    tags: [
      'Project management',
      'Technical reporting',
      'Tax incentives and subsidized funding',
      'Vendor management',
    ],
  },
  {
    id: 'dashboards',
    featured: false,
    title: 'Dashboards and Data Management for Management Reporting and Controlling',
    category: 'Data Analysis',
    summary: 'Monitor the company’s finances and operations using automatically updated data.',
    image: dashboardsImage,
    imageAlt: 'Data from ERP, CRM, web and Excel flowing into a single dashboard',
    kpis: [
      { value: '12', label: 'dashboards developed' },
      { value: '48', label: 'database tables and general ledger accounts linked' },
    ],
    story: {
      challenge:
        'Following errors in automated accounting routines, the company needed to monitor ERP postings and transactions on the web platform. It also needed financial reports to support decision-making, but had no management reporting or controlling tool.',
      goals:
        'Verify the accuracy of accounting processes and provide management with reliable data to support decision-making.',
      contribution:
        'Introduced cost accounting (and later divisional accounting), selected the accounts and performance indicators to monitor, analyzed data sources (web platform and ERP databases), and defined web-based dashboards and conducted acceptance testing.',
      solution:
        'Dashboards to monitor key general ledger accounts and platform activity, along with dashboards for management reporting and controlling.',
    },
    tags: [
      'Management reporting and controlling',
      'Cost accounting',
      'Divisional accounting',
      'Data analysis',
      'KPI definition',
    ],
  },
  {
    id: 'it-infrastructure',
    featured: false,
    title: 'IT Infrastructure Optimization: Cloud, Network, Device Fleet, Telephony, Email and Document Management',
    category: 'IT Infrastructure',
    summary: 'Reorganizing the IT infrastructure to eliminate unnecessary costs and enable long-term scalability.',
    image: itInfrastructureImage,
    imageAlt: 'Tangled pile of servers, computers, phones, printers and emails',
    kpis: [
      { value: '79', label: 'devices migrated to Entra ID' },
      { value: '6', label: 'locations with standardized configurations' },
      { value: '22', label: 'on-premises virtual machines decommissioned' },
      { value: '3,000,000+', label: 'documents migrated to SharePoint' },
    ],
    story: {
      challenge:
        'Address the issues within the existing, disorganized infrastructure, eliminate unnecessary costs and improve scalability to avoid lengthy delays when opening new locations.',
      goals:
        'Migrate services, user accounts and stored documents to the cloud; optimize email, telephony and software license management; refresh the device fleet (PCs and printers); and define a standard configuration for each new location.',
      contribution:
        'Analyzed the existing environment, defined PC and printer standards, replaced and configured new devices, managed licensing and the Microsoft tenant, coordinated the migration of services from on-premises servers to the cloud, migrated documents from the on-premises server to SharePoint, and sourced, evaluated and coordinated 5 vendors (printers, connectivity and IT equipment).',
      solution:
        'Services migrated to the cloud, devices moved to Microsoft Entra ID, documents migrated to SharePoint (1.2 TB), hardware optimized and replaced, and standardized PC and printer configurations.',
    },
    tags: [
      'Microsoft tenant management',
      'Microsoft Entra ID',
      'SharePoint',
      'Outlook',
      'Wildix telephony',
      'Cloud migration',
      'Vendor management',
      'IT process standardization',
      'PC configuration',
    ],
  },
  {
    id: 'welfare-consulting',
    featured: false,
    title: 'Employee Benefits Consulting: Company Policies and Support with Union Agreements',
    category: 'Consulting',
    summary: 'Tailored employee benefits plans, from needs analysis to employee training.',
    image: welfareConsultingImage,
    imageAlt: 'Tailor measuring a jacket with the word WELFARE on it',
    kpis: [
      { value: '92', label: 'employee benefits plans implemented' },
      { value: '3,254', label: 'employees covered' },
      { value: '€3,000,000+', label: 'employee benefits credits managed' },
    ],
    story: {
      challenge:
        'To launch an employee benefits plan, client companies needed to analyze their needs, define the plan in a company policy or union agreement, and train employees on how to use it.',
      goals:
        'Provide each company with a compliant employee benefits plan tailored to its specific needs.',
      contribution:
        'Analyzed company needs, drafted company policies, supported meetings with trade unions, and trained employees on how to use their benefits.',
      solution:
        'Employee benefits plans implemented through company policies or union agreements.',
    },
    tags: [
      'Employee benefits regulations',
      'Policy drafting',
      'Labor relations',
      'Business consulting',
      'Training',
    ],
  },
];
