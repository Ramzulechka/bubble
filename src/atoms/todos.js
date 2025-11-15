import { atom } from "jotai";
import axios from "axios";

const url = "https://6917feb221a96359486e7931.mockapi.io/users";

export const dataAtom = atom([]);

export const getAtom = atom(
  null,
  async (get, set) => {
    try {
      const { data } = await axios.get(url);
      set(dataAtom, data); 
    } catch (error) {
      console.log(error);
    }
  }
);

export const deleteAtom = atom(
  null,
  async (get, set, id) => {
    try {
      await axios.delete(`${url}/${id}`);
      const prev = get(dataAtom);
      const updated = prev.filter(item => item.id !== id);
      set(dataAtom, updated);
    } catch (error) {
      console.log(error);
    }
  }
)


export const addAtom = atom(
  null,
  async (get, set, newUser) => {
    try {
      const { data } = await axios.post(url, newUser);
      const prev = get(dataAtom);
      const updated = [...prev,data];
      set(dataAtom,updated);
    } catch (error) {
      console.log(error);
    }
  }
)

export const editAtom = atom(
  null,
  async (get, set, updateUser) => {
    try {
      const { data } = await axios.put(`${url}/${updateUser.id}`, updateUser);
      const prev = get(dataAtom);
      const updated = prev.map(item => item.id === data.id ? data : item);
      set(dataAtom,updated);
    } catch (error) {
      console.log(error);
    }
  }
) 