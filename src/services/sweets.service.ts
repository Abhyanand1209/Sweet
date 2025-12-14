import prisma from "../config/prisma.js";

export const createSweet = (data: any) =>
  prisma.sweet.create({ data });

export const getSweets = () =>
  prisma.sweet.findMany();

export const updateSweet = (id: string, data: any) =>
  prisma.sweet.update({ where: { id }, data });

export const deleteSweet = (id: string) =>
  prisma.sweet.delete({ where: { id } });

export const purchaseSweet = async (id: string) => {
  const sweet = await prisma.sweet.findUnique({ where: { id } });
  if (!sweet || sweet.quantity === 0) {
    throw new Error("Out of stock");
  }

  return prisma.sweet.update({
    where: { id },
    data: { quantity: sweet.quantity - 1 },
  });
};

export const restockSweet = (id: string, qty: number) =>
  prisma.sweet.update({
    where: { id },
    data: { quantity: { increment: qty } },
  });