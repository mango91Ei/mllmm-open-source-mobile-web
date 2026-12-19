import request from '@/api/request'
import { API_ARRANGE } from '@/constants/psa'

/** 紫微排盘：arrangeDate 为前端算出的真太阳时（yyyy-MM-dd HH:mm:ss）。 */
export function psaArrange(gender, arrangeDate) {
  return request.post(API_ARRANGE, { gender, arrangeDate }, { skipErrorMessage: true })
}
