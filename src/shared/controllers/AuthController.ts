import { BackendMethod, remult, repo, UserInfo, withRemult } from 'remult';
import type express from 'express';
// import bcrypt from 'bcryptjs';
import { CenterMaster } from '../CenterMaster.entity';
import { Permission, Roles, User } from '../User.entity';

declare module 'remult' {
  export interface RemultContext {
    request?: express.Request;
    user?: UserInfo;
  }
}

export class AuthController {
  @BackendMethod({ allowed: true })
  static async signUp(
    name: string,
    username: string,
    password: string
  ): Promise<{
    id: number;
    name: string;
    username: string;
    user_type: string;
    user_center: string;
    roles: string[];
    permissions: string[];
  }> {
    const cleanName = (name || '').trim();
    const cleanUsername = (username || '').trim().toLowerCase();

    if (!cleanName) {
      throw new Error('Name is required');
    }
    if (!cleanUsername) {
      throw new Error('Email is required');
    }
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }

    const userRepo = remult.repo(User);
    const existing = await userRepo.findFirst({ username: cleanUsername });
    if (existing) {
      throw new Error('An account with this email already exists');
    }

    const activeCenter = await remult
      .repo(CenterMaster)
      .findFirst({ is_active: 1 });
    const centerCode = activeCenter?.center_code || 'MAIN';

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await userRepo.insert({
      name: cleanName,
      username: cleanUsername,
      password: hashedPassword,
      user_type: 'USER',
      is_active: 'yes',
      center_code: centerCode,
      status: 'ACTIVE',
    });

    return {
      id: createdUser.id,
      name: createdUser.name || '',
      username: createdUser.username || '',
      user_type: createdUser.user_type || 'USER',
      user_center: createdUser.center_code || centerCode,
      roles: [],
      permissions: [],
    };
  }

  @BackendMethod({ allowed: true })
  static async signIn(
    username: string,
    password: string
  ): Promise<{
    id: number;
    name: string;
    username: string;
    user_type: string;
    user_center: string;
    roles: string[];
    permissions: string[];
  }> {
    const cleanUsername = (username || '').trim();
    let user = await remult.repo(User).findFirst({ username: cleanUsername });
    if (!user && cleanUsername.toLowerCase() !== cleanUsername) {
      user = await remult
        .repo(User)
        .findFirst({ username: cleanUsername.toLowerCase() });
    }

    if (!user) {
      throw new Error('Invalid user');
    }

    const bcrypt = require('bcryptjs');
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const userWithRoles = await remult.repo(User).findId(user.id, {
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const roles: string[] = [];
    const permissionsSet = new Set<string>();

    
    if (userWithRoles?.userRoles?.length) {
    for (const ur of userWithRoles.userRoles) {
      const role = ur.role;
      if (role) {
        roles.push(role.name);
        if (role.permissions?.length) {
          for (const rp of role.permissions) {
            if (rp.permission) {
              permissionsSet.add(rp.permission.name);
            }
          }
        }
      }
    }
  }

    return {
      id: user.id,
      name: user.name || '',
      username: user.username || '',
      user_type: user.user_type || '',
      user_center: user.center_code || '',
      roles,
      permissions: Array.from(permissionsSet),
    };
  }

  static async whoAmI() {
    return remult.user;
  }
}
