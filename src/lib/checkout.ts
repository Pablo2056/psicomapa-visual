// Cole aqui o link do checkout. Todos os botões de compra da página usam este valor.
export const CHECKOUT_URL = "[COLAR LINK DO CHECKOUT AQUI]";

// Enquanto o link não for colado, os botões não levam a lugar nenhum (evita página de erro).
export const checkoutHref = /^https?:\/\//.test(CHECKOUT_URL) ? CHECKOUT_URL : "#";
