import supabase from "../config/db.js";

// Funzione per inserire un nuovo ospite nel database
const addGuest = async (invitato) => {
  const { presenza, restrizioni, altro_restrizioni, note } = invitato;
  const nome = invitato.nome.toUpperCase();
  const cognome = invitato.cognome.toUpperCase();

  const { data, error } = await supabase
    .from("invitato")
    .insert([{ nome, cognome, presenza, restrizioni, altro_restrizioni, note }])
    .select();

  if (error) throw new Error(error.message);
  return data[0];
};

const rewriteGuest = async (invitato) => {
  const { presenza, restrizioni, altro_restrizioni, note } = invitato;
  const nome = invitato.nome.toUpperCase();
  const cognome = invitato.cognome.toUpperCase();

  const { data: existingGuest, error: findError } = await supabase
    .from("invitato")
    .select("id") 
    .eq("nome", nome)
    .eq("cognome", cognome)
    .limit(1);

  if (findError) throw new Error(findError.message);

  if (existingGuest.length > 0) {
    const { data, error } = await supabase
      .from("invitato")
      .update({ presenza, restrizioni, altro_restrizioni, note })
      .eq("id", existingGuest[0].id)
      .select();

    if (error) throw new Error(error.message);
    return data[0];
  }

  // Se non esiste, fai un inserimento
  const { data, error } = await supabase
    .from("invitato")
    .insert([{ nome, cognome, presenza, restrizioni, altro_restrizioni, note }])
    .select();

  if (error) throw new Error(error.message);
  return data[0];
};

// Funzione per ottenere tutti gli ospiti
const getAllGuests = async () => {
  const { data, error } = await supabase
      .from("invitato")
      .select();
  
  if (error) throw new Error(error.message);
  return data;
};

const verifyGuestExists = async (nome, cognome) => {
  nome = nome.toUpperCase();
  cognome = cognome.toUpperCase();

  const { data, error } = await supabase
    .from("invitato")
    .select("id") 
    .eq("nome", nome)
    .eq("cognome", cognome)
    .limit(1);

  if (error) throw new Error(error.message);

  return data.length > 0;
};

export { addGuest, getAllGuests, verifyGuestExists, rewriteGuest };
