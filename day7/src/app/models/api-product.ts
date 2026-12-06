export interface ApiProduct {
id: number;
title: string;
description: string;
price: number;
category: string;
thumbnail: string;//imag
brand?: string;
rating: number;
stock: number;
discountPercentage: number;
weight?: number;

dimensions?: {
  width: number;
  height: number;
  depth: number;
};

warrantyInformation?: string;


}
export interface ProductsResponse {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
}