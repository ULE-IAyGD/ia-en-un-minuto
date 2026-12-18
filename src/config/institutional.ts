export interface InstitutionalLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  icon: string;
  links: InstitutionalLink[];
}

export interface FooterLogo {
  label: string;
  href: string;
  image: string;
}

export const institutionalBrand = {
  title: 'Inteligencia Artificial y Gobierno del Dato',
  subtitle: 'Vicerrectorado de Infraestructuras, Sostenibilidad y Transformación Digital',
} as const;

export const eurecaLink = {
  label: 'EURECA-PRO Universidad de León',
  href: 'https://eurecapro.unileon.es/',
  image: '/images/branding/eureca-pro-logo.png',
} as const;

export const secondaryLinks: InstitutionalLink[] = [
  { label: 'Campus', href: 'https://www.unileon.es/campus' },
  { label: 'Internacional', href: 'https://www.unileon.es/internacional' },
  { label: 'Biblioteca', href: 'https://biblioteca.unileon.es/' },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Vive Unileon',
    icon: '/images/branding/acceso_directo50x50.png',
    links: [
      { label: 'Cambio de contraseña', href: 'https://www.unileon.es/cambio_contrasena' },
      { label: 'Directorio y Teléfonos', href: 'https://www.unileon.es/directorio-y-telefonos' },
      {
        label: 'Carné Universitario',
        href: 'https://www.unileon.es/estudiantes/servicios-estudiantes/carne-universitario',
      },
      { label: 'Actividades Culturales', href: 'https://actividadesculturales.unileon.es/' },
      { label: 'Área de Estudiantes', href: 'https://servicios.unileon.es/actividad-estudiantil/' },
      { label: 'Servicio de Deportes', href: 'https://www.unileon.es/deportes' },
      { label: 'Centro de Idiomas', href: 'http://centrodeidiomas.unileon.es/' },
      { label: 'Oficina Verde', href: 'http://servicios.unileon.es/oficina-verde/' },
      {
        label: 'Oficina de Prácticas y Empleabilidad',
        href: 'https://servicios.unileon.es/oficina-de-practicas-y-empleabilidad/',
      },
      { label: 'Colegio Mayor San Isidoro', href: 'https://colegiomayor.unileon.es/' },
      { label: "Colegio Mayor 'La Tebaida'", href: 'https://latebaida.unileon.es/' },
      {
        label: 'Servicios Universitarios Generales',
        href: 'https://servicios.unileon.es/servicios-universitarios-generales/',
      },
      {
        label: 'Promociones Comerciales',
        href: 'https://www.unileon.es/universidad/promociones-comerciales',
      },
      { label: 'Objetivos de Desarrollo Sostenible', href: 'https://ods.unileon.es/' },
      { label: 'Servicio de Publicaciones', href: 'https://publicaciones.unileon.es' },
    ],
  },
  {
    title: 'Portales Unileon',
    icon: '/images/branding/portales50x50.png',
    links: [
      { label: 'Oficina de Evaluación y Calidad', href: 'http://calidad.unileon.es/' },
      { label: 'Portal de Transparencia', href: 'https://transparencia.unileon.es/' },
      {
        label: 'Canal de denuncias',
        href: 'https://www.unileon.es/universidad-de-leon-contra-el-fraude',
      },
      { label: 'Escuela de Doctorado', href: 'https://esdule.unileon.es/' },
      { label: 'Biblioteca', href: 'http://biblioteca.unileon.es/' },
      { label: 'Repositorio Institucional BULERIA', href: 'https://buleria.unileon.es/' },
      { label: 'Extensión Universitaria', href: 'https://extensionuniversitaria.unileon.es/' },
      { label: 'Escuela de Formación', href: 'http://servicios.unileon.es/escuela-de-formacion/' },
      { label: 'FGULEM', href: 'http://fgulem.unileon.es' },
      { label: 'ULE Online', href: 'http://online.unileon.es/' },
      { label: 'Gestión Remota', href: 'http://sic.unileon.es/gestion-remota/' },
      { label: 'Ulevirtuoso (Software)', href: 'https://ulevirtuoso.unileon.es/' },
      {
        label: 'HRS4R en la ULE',
        href: 'https://www.unileon.es/investigadores/investigar-transferir/hrs4r',
      },
      { label: 'Portal Científico', href: 'https://portalcientifico.unileon.es/' },
      { label: 'Unidad de Cultura Científica', href: 'https://culturacientifica.unileon.es/' },
    ],
  },
  {
    title: 'Recursos en línea',
    icon: '/images/branding/servicio_en_linea50x50.png',
    links: [
      { label: 'Moodle Institucional', href: 'http://agora.unileon.es/' },
      { label: 'Secretaría virtual', href: 'https://secretariavirtual.unileon.es/' },
      { label: 'Google ULe (Correo electrónico)', href: 'https://www.unileon.es/google-ule' },
      { label: 'CAU', href: 'https://cau.unileon.es/' },
      { label: 'Guía Docente', href: 'https://guiadocente.unileon.es/' },
      { label: 'Plan Docente', href: 'https://pdocente.intracampus.unileon.es/' },
      { label: 'Solicitud y depósito del TFG/M', href: 'https://tfg.unileon.es/' },
      {
        label: 'Gestión Estudios de Doctorado',
        href: 'https://www.unileon.es/estudiantes/estudiantes-doctorado/gestion-de-actividades-y-deposito-de-tesis',
      },
      { label: 'Carga de actas', href: 'https://cargadeactas.intracampus.unileon.es/' },
      {
        label: 'Universitas XXI Investigación',
        href: 'https://unixxi.unileon.es/uxxiinve/indexInv.jsp',
      },
      { label: 'Sede Electrónica', href: 'http://sede.unileon.es/' },
      {
        label: 'Tramitador unileon',
        href: 'https://sede.unileon.es/tramitador/funcionario?idEntidad=ULE&entrada=funcionario&idLogica=loginComponent&fkIdioma=ES',
      },
      { label: 'Perfil del Contratante', href: 'https://bit.ly/2Dpddh6' },
      { label: 'Portal del Empleado', href: 'https://empleado.unileon.es/' },
      { label: 'Videoteca', href: 'https://videos.unileon.es/' },
    ],
  },
];

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/unileon', icon: 'facebook' },
  { label: 'Instagram', href: 'https://instagram.com/unileon_es', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/universidaddeleon', icon: 'youtube' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/108566', icon: 'linkedin' },
  { label: 'Twitter', href: 'https://www.twitter.com/unileon', icon: 'twitter' },
] as const;

export const legalLinks = {
  avisoLegal: { label: 'Aviso legal', href: 'https://www.unileon.es/aviso-legal' },
  politicaPrivacidad: {
    label: 'Política de privacidad',
    href: 'https://www.unileon.es/politica-de-privacidad',
  },
  mapaWeb: { label: 'Mapa de la web', href: 'https://www.unileon.es/mapa' },
} satisfies Record<string, InstitutionalLink>;

export const footerLogos: FooterLogo[] = [
  { label: 'Red Crusoe', href: 'https://redcrusoe.com/', image: '/images/branding/crusoe_bn.png' },
  {
    label: 'Universia',
    href: 'https://www.universia.es/',
    image: '/images/branding/universia_bn.png',
  },
  { label: 'Digis3', href: 'https://digis3.eu/', image: '/images/branding/digis3.png' },
  {
    label: 'Grupo Compostela de Universidades',
    href: 'https://web.gcompostela.org',
    image: '/images/branding/cgu_bn.png',
  },
  {
    label: 'HR Excellence in Research',
    href: 'https://www.unileon.es/investigadores/investigar-transferir/hrs4r',
    image: '/images/branding/hrs4r_bn.png',
  },
];

export const institutionalContact = {
  phone: '987 291 000',
  contactUrl: 'https://www.unileon.es/contacto',
  email: 'ia@unileon.es',
  portalUrl: 'https://ia.unileon.es/',
} as const;
