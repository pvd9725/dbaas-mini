import { NextResponse } from "next/server";
import docker from "@/lib/docker";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const instance = await prisma.databaseInstance.findUnique({
      where: { id },
    });
    if (!instance)
      return NextResponse.json({ error: "Không tìm thấy" }, { status: 404 });

    const container = docker.getContainer(instance.containerId);
    await container.stop().catch(() => {});
    await container.remove().catch(() => {});

    await prisma.databaseInstance.delete({ where: { id } });
    return NextResponse.json({ message: "Đã xóa thành công" });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi không xác định";
    console.error("Lỗi xóa DB:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { action } = await req.json();
    const instance = await prisma.databaseInstance.findUnique({
      where: { id },
    });
    if (!instance)
      return NextResponse.json({ error: "Không tìm thấy" }, { status: 404 });

    const container = docker.getContainer(instance.containerId);
    if (action === "stop") {
      await container.stop();
    } else if (action === "start") {
      await container.start();
    }

    const updated = await prisma.databaseInstance.update({
      where: { id },
      data: { status: action === "start" ? "RUNNING" : "STOPPED" },
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Lỗi không xác định";
    console.error("Lỗi bật/tắt DB:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
