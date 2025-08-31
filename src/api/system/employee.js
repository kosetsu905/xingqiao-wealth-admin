import request from '@/utils/request'
import {parseStrEmpty} from "@/utils/ruoyi";
export function listInfo(query) {
  return request({
    url: '/system/agency/employee/list',
    method: 'get',
    params: query
  })
}


export function getInfo(employeeId) {
  return request({
    url: '/system/agency/employee/getInfo/' + parseStrEmpty(employeeId),
    method: 'get'
  })
}


export function delInfo(employeeId) {
  return request({
    url: '/system/agency/employee/delInfo' + employeeId,
    method: 'delete'
  })
}


export function authInfo(data) {
  return request({
    url: '/system/agency/employee/authInfo',
    method: 'post',
    data: data
  })
}
