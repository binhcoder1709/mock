import * as moment from 'moment';

export const prefix = () => {
  return moment('2025-07-13').format('YYMMDD');
};
