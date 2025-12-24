"use client";

import { message } from "antd";

export function useMessageApi() {
  const [messageApi, contextHolder] = message.useMessage();

  const copySuccess = () => {
    messageApi.success({
      content: "คัดลอกลิงก์แล้ว!",
      duration: 2,
    });
  };

  return { contextHolder, copySuccess };
}
