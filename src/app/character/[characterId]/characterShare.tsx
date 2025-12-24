"use client";

import { useEffect, useState } from "react";
import api from "@/app/Config/axios_config";
import { Modal, Typography, Image } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { useMessageApi } from "./useMessageApi";
import {
  LineShareButton,
  LineIcon,
  TwitterShareButton,
  TwitterIcon,
  FacebookShareButton,
  FacebookIcon,
  FacebookMessengerShareButton,
  FacebookMessengerIcon,
} from "react-share";

const { Title } = Typography;

export default function CharacterShare({
  characterId,
}: {
  characterId: string;
}) {
  const [data, setData] = useState<any>(null);
  const [openShare, setOpenShare] = useState(false);
  const { contextHolder, copySuccess } = useMessageApi();

  const shareUrl = `https://character-web-dev.ookbee.xyz/character/${characterId}`;

  const fetchData = async () => {
    try {
      const res = await api.get(`/api/og/character/${characterId}`);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [characterId]);

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    copySuccess(); // เรียก message จากไฟล์ที่แยกไว้
  };

  return (
    <div>
      {contextHolder}

      {/* BUTTON OPEN SHARE MODAL */}
      <button
        className="px-4 py-2 bg-green-600 text-white rounded ml-2"
        onClick={() => setOpenShare(true)}
      >
        แชร์ตัวละครนี้
      </button>

      {/* SHARE MODAL */}
      <Modal
        open={openShare}
        footer={null}
        centered
        width={480}
        height={464}
        onCancel={() => setOpenShare(false)}
      >
        <Title
          level={4}
          className="text-center mb-3"
          style={{ textAlign: "center" }}
        >
          แชร์
        </Title>

        {/* PREVIEW IMAGE */}
        <div style={{ marginBottom: 20 }}>
          <Image
            src={`https://character-web-dev.ookbee.xyz/api/og/character/${characterId}`}
            width="100%"
            style={{ borderRadius: 12 }}
            preview={false}
          />
        </div>

        {/* SHARE BUTTONS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 10,
            textAlign: "center",
          }}
        >
          {/* Copy link BUTTONS */}
          <div onClick={copyLink} style={{ cursor: "pointer" }}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                backgroundColor: "#eee",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
              }}
            >
              <CopyOutlined style={{ fontSize: 22 }} />
            </div>
            <p style={{ marginTop: 6, fontSize: 12 }}>Copy link</p>
          </div>

          {/* LINE */}
          <div style={{ textAlign: "center" }}>
            <LineShareButton url={shareUrl}>
              <LineIcon size={50} round />
            </LineShareButton>
            <p style={{ marginTop: 6, fontSize: 12 }}>Line</p>
          </div>

          {/* X */}
          <div style={{ textAlign: "center" }}>
            <TwitterShareButton url={shareUrl}>
              <TwitterIcon size={50} round />
            </TwitterShareButton>
            <p style={{ marginTop: 6, fontSize: 12 }}>X</p>
          </div>

          {/* Facebook */}
          <div style={{ textAlign: "center" }}>
            <FacebookShareButton url={shareUrl}>
              <FacebookIcon size={50} round />
            </FacebookShareButton>
            <p style={{ marginTop: 6, fontSize: 12 }}>Facebook</p>
          </div>

          {/* Messenger */}
          <div style={{ textAlign: "center" }}>
            <FacebookMessengerShareButton url={shareUrl} appId="YOUR_APP_ID">
              <FacebookMessengerIcon size={50} round />
            </FacebookMessengerShareButton>
            <p style={{ marginTop: 6, fontSize: 12 }}>Messenger</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
