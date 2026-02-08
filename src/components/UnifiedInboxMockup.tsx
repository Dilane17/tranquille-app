// UnifiedInboxMockup.tsx
export default function UnifiedInboxMockup() {
  const messages = [
    {
      id: 1,
      name: "Sarah Chen",
      channel: "WhatsApp",
      text: "Hi! Can we schedule a call...",
      time: "2 min ago",
      status: "To handle",
    },
    {
      id: 2,
      name: "Marcus Johnson",
      channel: "Gmail",
      text: "Invoice approved! Payment sent...",
      time: "1 hour ago",
      status: "To handle",
    },
    {
      id: 3,
      name: "Alex Rivera",
      channel: "WhatsApp",
      text: "Thanks for the quick turnaround!",
      time: "Yesterday",
      status: "Done",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden max-w-lg mx-auto">
      <div className="bg-purple-600 text-white px-5 py-3 font-medium flex items-center justify-between">
        <span>Unified Inbox</span>
        <span className="text-sm opacity-90">•••</span>
      </div>

      <div className="divide-y divide-gray-100">
        {messages.map((msg) => (
          <div key={msg.id} className="p-4 hover:bg-gray-50">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{msg.name}</p>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{msg.text}</p>
                <div className="mt-2 flex items-center gap-2">
                  {msg.status === "To handle" ? (
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      To handle
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                      Done
                    </span>
                  )}
                  {msg.channel === "WhatsApp" && (
                    <span className="text-xs text-green-600">WhatsApp</span>
                  )}
                  {msg.channel === "Gmail" && (
                    <span className="text-xs text-red-600">Gmail</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 py-4 italic">
        ...swipe to snooze
      </p>
    </div>
  );
}
