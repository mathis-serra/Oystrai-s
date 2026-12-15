import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

const userRepository = () => AppDataSource.getRepository(User);

export async function createUser(name: string, surname: string): Promise<User> {
  const user = userRepository().create({ name, surname });
  return userRepository().save(user);
}
