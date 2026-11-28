import { request } from '../core/request';
import type { RequestOptions } from '../core/request';

export const httpGet = <T>(url: string, options?: RequestOptions) =>
  request<T>('GET', url, options);

export const httpPost = <T>(url: string, options?: RequestOptions) =>
  request<T>('POST', url, options);

export const httpPut = <T>(url: string, options?: RequestOptions) =>
  request<T>('PUT', url, options);

export const httpDelete = <T>(url: string, options?: RequestOptions) =>
  request<T>('DELETE', url, options);
