import { toUserDto } from "@/models/user.model.js";
import { usersService } from "@/services/users.service.js";
import { ValidationError } from "@/shared/errors.js";
import type { RegisterRequest } from "@/types/auth.types.js";
import type { NextFunction, Request, Response } from "express";

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const body = req.body as Partial<RegisterRequest>;
      const email = body.email?.trim() ?? "";
      const password = body.password ?? "";
      const confirmPassword = body.confirmPassword ?? "";

      const errors: Record<string, string[]> = {};

      if (!email) {
        errors["email"] = ["El campo email es obligatorio"];
      } else if (!email.includes("@")) {
        errors["email"] = ["Formato de correo inválido"];
      }

      if (!password) {
        errors["password"] = ["El campo contraseña es obligatorio"];
      } else if (password.length < 6) {
        errors["password"] = ["La contraseña debe tener al menos 6 caracteres"];
      }

      if (!confirmPassword) {
        errors["confirmPassword"] = [
          "El campo confirmar contraseña es obligatorio",
        ];
      } else if (password && password !== confirmPassword) {
        errors["confirmPassword"] = ["Las contraseñas no coinciden"];
      }

      if (Object.keys(errors).length > 0) {
        throw new ValidationError("Error de validación", errors);
      }

      const user = await usersService.createUser(email, password);

      return res.status(201).json({ data: toUserDto(user) });
    } catch (error) {
      return next(error);
    }
  },
};
