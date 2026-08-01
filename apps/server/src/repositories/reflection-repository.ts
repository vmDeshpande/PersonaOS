import { UserModel } from "../models/user";

export class ReflectionRepository {
  async saveReflection(
    userId: string,
    reflection: string,
    analysis: any,
  ) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        $push: {
          reflections: {
            date: new Date(),
            reflection,
            analysis,
          },
        },
      },
      {
        new: true,
      },
    );
  }

  async getReflections(userId: string) {
    const user = await UserModel.findById(userId);

    return user?.reflections ?? [];
  }
}