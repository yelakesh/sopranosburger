const authMessages = {
  invalid_credentials: 'Correo o contraseña incorrectos.',
  email_not_confirmed: 'Confirma tu correo antes de entrar. Revisa tu bandeja de entrada.',
  user_already_exists: 'Ya existe una cuenta con ese correo.',
  weak_password: 'La contraseña es demasiado débil.',
  same_password: 'La nueva contraseña debe ser distinta de la anterior.',
  over_email_send_rate_limit: 'Se han enviado demasiados correos. Inténtalo más tarde.',
  over_request_rate_limit: 'Demasiados intentos. Espera unos minutos.',
  email_address_invalid: 'El correo electrónico no es válido.',
};

export function errorMessage(error) {
  // P0001: mensajes lanzados por nuestras funciones de la base de datos
  if (error.code === 'P0001') return error.message;
  if (error.code === '23P01') return 'Ese turno se solapa con otra reserva.';
  if (error.code === '23505') return 'Ya existe un elemento con ese nombre.';
  if (error.code === '23503') return 'No se puede eliminar: todavía tiene platos asignados.';
  return authMessages[error.code] ?? 'Algo ha fallado. Inténtalo de nuevo.';
}
