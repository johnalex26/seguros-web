// 1. Conexión a tu base de datos en Supabase
const SUPABASE_URL = 'https://eciqzksfdljyukcawwbc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_WgOj6hFChMQle8GHZWH3Tw_hYtdNGIi';

const clienteSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Captura del formulario y envío a la tabla "cotizaciones"
const form = document.getElementById('form-cotizacion');
const estado = document.getElementById('estado-envio');
const btnEnviar = document.getElementById('btn-enviar');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando...';
  estado.textContent = '';

  const cotizacion = {
    nombre: document.getElementById('nombre').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    tipo_seguro: document.getElementById('tipo_seguro').value,
    mensaje: document.getElementById('mensaje').value.trim(),
  };

  const { error } = await clienteSupabase
    .from('cotizaciones')
    .insert([cotizacion]);

  if (error) {
    console.error('Error al guardar en Supabase:', error);
    estado.style.color = '#dc2626';
    estado.textContent = 'Hubo un error al enviar tu solicitud. Intenta de nuevo.';
  } else {
    estado.style.color = '#15803d';
    estado.textContent = '✓ ¡Solicitud recibida! Nos pondremos en contacto contigo pronto.';
    form.reset();
  }

  btnEnviar.disabled = false;
  btnEnviar.textContent = 'Enviar solicitud';
});