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
}