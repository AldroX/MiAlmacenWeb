const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error(
    'JWT_SECRET no está definido. Verifica la carga de backend/.env',
  );
}

export const jwtConstants = {
  secret,
};
