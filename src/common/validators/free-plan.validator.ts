import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { PlanType } from '../enums/plan.enum';
import { CreatePlanRequestDto } from 'src/modules/plan/dto/request/create-plan.request.dto';
import { MESSAGE_KEY } from 'src/locales';

@ValidatorConstraint({ name: 'IsPriceValidForFreePlan', async: false })
export class IsPriceValidForFreePlan implements ValidatorConstraintInterface {
  validate(price: number, args: ValidationArguments) {
    const object = args.object as CreatePlanRequestDto;
    if (object.type === PlanType.FREE) {
      return price === 0 || price === undefined || price === null;
    }
    return true;
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property}: ${MESSAGE_KEY.PRICE_MUST_BE_EQUAL_0_IN_FREE_PLAN}`;
  }
}
