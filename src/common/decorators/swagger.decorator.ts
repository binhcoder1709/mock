import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiOkResponse,
  ApiResponseOptions,
  getSchemaPath,
} from '@nestjs/swagger';
import {
  ReferenceObject,
  SchemaObject,
} from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import {
  BaseResponse,
  PaginationResponse,
} from '../interfaces/response.interface';

type ApiCustomResponseOptions = ApiResponseOptions & {
  type: Type<unknown>;
  isArray?: boolean;
};

export const ApiSuccessPaginatedResponse = (
  options: ApiCustomResponseOptions,
) => {
  const addOnOptions: Partial<ApiCustomResponseOptions> = { ...options };
  delete addOnOptions.type;

  return applyDecorators(
    ApiExtraModels(BaseResponse, options.type),
    ApiExtraModels(PaginationResponse, options.type),
    ApiOkResponse({
      ...addOnOptions,
      schema: {
        allOf: [
          { $ref: getSchemaPath(BaseResponse) },
          {
            properties: {
              data: {
                allOf: [
                  {
                    $ref: getSchemaPath(PaginationResponse),
                  },
                  {
                    properties: {
                      items: {
                        type: 'array',
                        items: {
                          $ref: getSchemaPath(options.type),
                        },
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
      },
    }),
  );
};

export const ApiSuccessResponse = (options: ApiCustomResponseOptions) => {
  let schemaObject: ReferenceObject | SchemaObject = {
    $ref: getSchemaPath(options.type),
  };
  if (options.isArray) {
    schemaObject = {
      type: 'array',
      items: {
        $ref: getSchemaPath(options.type),
      },
    };
  }

  return applyDecorators(
    ApiExtraModels(BaseResponse, options.type),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(BaseResponse) },
          {
            properties: {
              data: schemaObject,
            },
          },
        ],
      },
    }),
  );
};
