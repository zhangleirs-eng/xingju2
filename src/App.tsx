import React, { useState, useRef } from "react";
import {
  Search,
  Filter,
  Home,
  PieChart,
  User,
  Cloud,
  LayoutGrid,
  Gamepad2,
  BookOpen,
  PlaySquare,
  MoreHorizontal,
  Target,
  Copy,
  RefreshCw,
} from "lucide-react";

// --- Shared Components ---

// EditableText matching "red box" requirements
const EditableText = ({
  text,
  onTextChange,
  className,
  prefix = "",
  suffix = "",
}: {
  text: string;
  onTextChange: (val: string) => void;
  className?: string;
  prefix?: string;
  suffix?: string;
}) => {
  return (
    <span className="flex items-center">
      {prefix && <span className="mr-1">{prefix}</span>}
      <span
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => onTextChange(e.currentTarget.textContent || "")}
        className={`outline-none border border-transparent hover:border-red-400 focus:border-red-500 px-1 rounded transition-colors whitespace-nowrap min-w-[1ch] ${className}`}
      >
        {text}
      </span>
      {suffix && <span className="ml-1">{suffix}</span>}
    </span>
  );
};

// ImageUpload matching "green box / black box" requirements
const ImageUpload = ({
  imageUrl,
  onUpload,
  defaultElement,
  className,
  rounded = false,
  isBackground = false,
  imageClassName,
  children,
}: any) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      className={`cursor-pointer group relative ${className}`}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            onUpload(URL.createObjectURL(e.target.files[0]));
          }
        }}
      />
      {imageUrl ? (
        <img
          src={imageUrl}
          className={
            imageClassName ||
            `w-full ${isBackground ? "object-cover min-h-[320px]" : "h-full object-contain"} ${rounded ? "rounded-xl" : ""}`
          }
          alt="custom"
        />
      ) : (
        defaultElement
      )}
      {children}
      <div
        className={`absolute inset-0 border-2 border-transparent group-hover:border-green-400 pointer-events-none transition-colors z-50 ${rounded ? "rounded-xl" : ""}`}
      ></div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  // Global State
  const [appBg, setAppBg] = useState<string | null>(null);
  const appBgInputRef = useRef<HTMLInputElement>(null);
  const [personalEarn, setPersonalEarn] = useState("7260.36");
  const [totalEarn, setTotalEarn] = useState("34502.54");
  const [updateDate, setUpdateDate] = useState("2026-05-03");
  const [settleDate, setSettleDate] = useState("2026-05-01");
  const [syncIcon, setSyncIcon] = useState<string | null>(null);

  // Bottom Tabs State
  const [tabs, setTabs] = useState([
    { id: 1, label: "首页", iconUrl: null, DefaultIcon: Home },
    {
      id: 2,
      label: "数据",
      iconUrl: null,
      DefaultIcon: PieChart,
      active: true,
    },
    { id: 3, label: "我的", iconUrl: null, DefaultIcon: User },
  ]);

  // List Items State
  const [items, setItems] = useState([
    {
      uid: "1", // Use random or monotonic in real app, random is fine for key
      iconBg: null,
      title: "迅雷网盘",
      earnings: "1.1",
      accountId: "1976455625",
      date: "2026-05-01",
      copyIconBg: null,
    },
    {
      uid: "2",
      iconBg: null,
      title: "迅雷网盘",
      earnings: "3705.81",
      accountId: "1976455625",
      date: "2026-05-01",
      copyIconBg: null,
    },
  ]);

  // Actions
  const appendItem = (index: number) => {
    const clonedItem = { ...items[index], uid: Math.random().toString() };
    const newItems = [...items];
    newItems.splice(index + 1, 0, clonedItem);
    setItems(newItems);
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    (newItems[index] as any)[field] = value;
    setItems(newItems);
  };

  const updateTab = (index: number, url: string) => {
    const newTabs = [...tabs];
    newTabs[index].iconUrl = url;
    setTabs(newTabs);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center selection:bg-purple-200">
      {/* Mobile Constraint Canvas */}
      <div
        className="w-full max-w-[420px] bg-[#F5F6FA] relative shadow-2xl sm:rounded-[36px] sm:my-8 overflow-y-auto overflow-x-hidden border border-gray-200 hide-scrollbar pb-24 group cursor-pointer"
        onClick={() => appBgInputRef.current?.click()}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={appBgInputRef}
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setAppBg(URL.createObjectURL(e.target.files[0]));
            }
          }}
        />

        {/* Global Green Hover Border for Background Upload */}
        <div className="fixed sm:absolute inset-0 sm:w-[420px] pointer-events-none border-2 border-transparent group-hover:border-green-400 z-50 sm:rounded-[36px] transition-colors"></div>

        {/* Full App Background Layer */}
        <div className="absolute top-0 left-0 w-full min-h-full z-0 pointer-events-none">
          {appBg ? (
            <img
              src={appBg}
              className="w-full h-auto min-h-screen object-cover object-top"
              alt="bg"
            />
          ) : (
            <div className="w-full h-full bg-[#F5F6FA] flex flex-col items-center pt-[150px] text-gray-400 font-medium">
              <span>点击任意空白处，上传全屏组合背景</span>
              <span className="text-sm mt-1">
                （包含顶部内容和列表后方背景）
              </span>
            </div>
          )}
        </div>

        {/* Interactive Content Overlay Layer */}
        <div className="relative z-10 w-full min-h-screen pointer-events-none flex flex-col">
          {/* Dashboard Numbers Overlay (positioned at the bottom of the 360px original header space) */}
          <div className="w-full h-[360px] relative pointer-events-none shrink-0 border-b border-transparent">
            {/* The absolute positioned editable numbers */}
            <div className="absolute bottom-[32px] left-0 right-0 flex pointer-events-none">
              <div
                className="flex-1 flex justify-center pointer-events-auto pl-1"
                onClick={(e) => e.stopPropagation()}
              >
                <EditableText
                  text={personalEarn}
                  onTextChange={setPersonalEarn}
                  className="text-[26px] font-semibold text-[#6A5AFA] bg-white/50 backdrop-blur-sm px-2 rounded"
                />
              </div>
              <div
                className="flex-1 flex justify-center pointer-events-auto pl-3"
                onClick={(e) => e.stopPropagation()}
              >
                <EditableText
                  text={totalEarn}
                  onTextChange={setTotalEarn}
                  className="text-[26px] font-semibold text-[#6A5AFA] bg-white/50 backdrop-blur-sm px-2 rounded"
                />
              </div>
            </div>
          </div>

          {/* LIST SECTION */}
          <div
            className="px-4 mt-4 space-y-4 pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item, index) => (
              <div key={item.uid}>
                {/* If it's the second item or beyond, add the "Global Date Row" before it as per the screenshot design pattern */}
                {index > 0 && (
                  <div className="flex justify-between items-center text-[12px] text-gray-500 my-4 px-1">
                    <div className="flex items-center">
                      <ImageUpload
                        imageUrl={syncIcon}
                        onUpload={setSyncIcon}
                        className="w-4 h-4 mr-1.5 flex flex-shrink-0 items-center justify-center bg-[#0066FF] rounded-[2px]"
                        defaultElement={
                          <RefreshCw size={10} className="text-white" />
                        }
                      />
                      数据更新日期:
                      <EditableText
                        text={updateDate}
                        onTextChange={setUpdateDate}
                        className="ml-1"
                      />
                    </div>
                    <div className="flex items-center">
                      数据结算日期:
                      <EditableText
                        text={settleDate}
                        onTextChange={setSettleDate}
                        className="ml-1"
                      />
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_20px_rgb(0,0,0,0.02)] border border-gray-50">
                  {/* Top Row: Icon + Info + Button */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      {/* App Icon Upload (Green Box) */}
                      <ImageUpload
                        imageUrl={item.iconBg}
                        onUpload={(url: string) =>
                          updateItem(index, "iconBg", url)
                        }
                        rounded={true}
                        className="w-16 h-16 flex-shrink-0"
                        defaultElement={
                          <div className="w-16 h-16 bg-[#3C82F6] rounded-[16px] flex items-center justify-center text-white">
                            {/* Fallback Icon mimicking 迅雷 bird */}
                            <svg
                              width="40"
                              height="40"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path
                                d="M5 12l5 5L20 7"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        }
                      />
                      <div className="flex flex-col justify-center items-start -ml-1">
                        {/* App Title (Red Box) */}
                        <EditableText
                          text={item.title}
                          onTextChange={(val) =>
                            updateItem(index, "title", val)
                          }
                          className="text-[17px] font-bold text-[#333] mb-0.5"
                        />
                        {/* Earnings (Red Box) */}
                        <div className="text-[15px] font-medium flex items-center ml-1">
                          <span className="font-bold text-[#333]">收益:</span>
                          <EditableText
                            text={item.earnings}
                            onTextChange={(val) =>
                              updateItem(index, "earnings", val)
                            }
                            className="text-[#6A5AFA] font-bold !px-0.5"
                          />
                          <span className="text-[#6A5AFA] font-bold">元</span>
                        </div>
                      </div>
                    </div>
                    {/* Append Items Button */}
                    <button
                      onClick={() => appendItem(index)}
                      className="bg-[#6A5AFA] mt-2 text-white px-4 py-1.5 rounded-lg text-[13px] font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all"
                    >
                      明细
                    </button>
                  </div>

                  {/* Account ID Row */}
                  <div className="bg-[#F8F9FC] rounded-xl px-3 py-2.5 mb-2 flex items-center">
                    <div className="flex items-center text-sm text-[#444]">
                      <span className="text-gray-500 mr-2">
                        UK/UID/ID/关键字:
                      </span>
                      <EditableText
                        text={item.accountId}
                        onTextChange={(val) =>
                          updateItem(index, "accountId", val)
                        }
                        className="font-medium mr-1"
                      />
                    </div>
                    {/* Copy Icon Upload (Green Box) */}
                    <ImageUpload
                      imageUrl={item.copyIconBg}
                      onUpload={(url: string) =>
                        updateItem(index, "copyIconBg", url)
                      }
                      className="w-5 h-5 flex-shrink-0"
                      defaultElement={
                        <Copy size={16} className="text-[#6A5AFA]" />
                      }
                    />
                  </div>

                  {/* Settle Date Row */}
                  <div className="bg-[#F8F9FC] rounded-xl px-3 py-2.5 flex items-center">
                    <span className="text-gray-500 text-sm mr-2">
                      数据结算至:
                    </span>
                    <EditableText
                      text={item.date}
                      onTextChange={(val) => updateItem(index, "date", val)}
                      className="text-sm text-[#444] font-medium"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM NAVIGATION - Anchored */}
        <div
          className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-between items-center pt-2 pb-6 px-10 shadow-[0_-4px_20px_rgb(0,0,0,0.03)] z-50 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {tabs.map((tab, idx) => (
            <div
              key={tab.id}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              {/* Bottom Nav Icon Upload (Green Box) */}
              <ImageUpload
                imageUrl={tab.iconUrl}
                onUpload={(url: string) => updateTab(idx, url)}
                className="w-7 h-7 flex items-center justify-center"
                defaultElement={
                  <tab.DefaultIcon
                    size={24}
                    className={tab.active ? "text-[#6A5AFA]" : "text-gray-400"}
                  />
                }
              />
              <span
                className={`text-[11px] font-medium ${tab.active ? "text-[#6A5AFA]" : "text-gray-400"}`}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        /* Hide scrollbars for cleaner mobile app presentation */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
}

// Inline helper for chevron drop
const ChevronDownIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    className="ml-1 text-gray-500"
  >
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
