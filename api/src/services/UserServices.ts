//api/src/services/UserServices.ts


import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

const userRepository = () => AppDataSource.getRepository(User);

export async function createUser(nom: string, prenom: string): Promise<User> {
  const user = userRepository().create({ nom, prenom });
  return userRepository().save(user);
}
