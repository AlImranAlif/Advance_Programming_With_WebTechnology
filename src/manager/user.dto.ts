import { IsNotEmpty, IsOptional, IsNumberString } from "class-validator";

export class CreateUserDTO {

  @IsOptional()
  fullName: string;

  @IsNotEmpty()
  @IsNumberString()
  phone: string;

}

export class UpdatePhoneDTO {

  @IsNotEmpty()
  @IsNumberString()
  phone: string;

}