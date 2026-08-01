import { UserModel } from "../models/user";

export class UserRepository {
  async findById(id: string) {
    return UserModel.findById(id);
  }

  async findByEmail(email: string) {
    return UserModel.findOne({ email });
  }

  async saveIdentity(userId: string, identity: any) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        identity,
      },
      {
        new: true,
      },
    );
  }

  async saveRoadmap(userId: string, roadmap: any) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        roadmap,
      },
      {
        new: true,
      },
    );
  }

  async saveResources(userId: string, curatedResources: any) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        curatedResources,
      },
      {
        new: true,
      },
    );
  }

  async saveExperience(userId: string, experience: any) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        experience,
      },
      {
        new: true,
      },
    );
  }

  async getExperience(userId: string) {
    const user = await UserModel.findById(userId);

    return user?.experience ?? null;
  }

  async saveRecommendations(userId: string, recommendations: any) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        recommendations,
      },
      {
        new: true,
      },
    );
  }

  async getRecommendations(userId: string) {
    const user = await UserModel.findById(userId);

    return user?.recommendations ?? null;
  }
}
