const supabase = require("../config/supabase");
const bcrypt = require('bcryptjs');


const saltRounds = 10;

const createUser = async ({ name, email, password, age, role }) => {
  // Check duplicate email
  const { data: existingUser } = await supabase
    .from("users")
    .select("id")
    .eq("email", email)
    .single();

  if (existingUser) {
    const error = new Error("Email already exists");
    error.status = 400;
    throw error;
  }

const hashedPassword = bcrypt.hashSync(password, 10); // 10 = salt rounds

  const { data, error } = await supabase
    .from("users")
    .insert([{ name, email, password: hashedPassword, age, role }])
    .select()
    .single();

  if (error) throw error;

  return data;
};

const getAllUsers = async () => {
  const { data, error } = await supabase.from("users").select("*");
  if (error) throw error;
  return data;
};

const getUserById = async (id) => {
  const { data, error } = await supabase.from("users").select("*").eq("id", id).single();
  if (error) {
    error.status = 404;
    throw error;
  }
  return data;
};

const updateUser = async (id, { name, email, password, age, role }) => {
  const updates = { name, email, age, role };

  if (password) {
    updates.password = await bcrypt.hash(password, saltRounds);
  }

  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    error.status = 404;
    throw error;
  }

  return data;
};

const deleteUser = async (id) => {
  const { data, error } = await supabase.from("users").delete().eq("id", id).select().single();
  if (error) {
    error.status = 404;
    throw error;
  }
  return data;
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
