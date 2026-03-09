export default function AnnouncementBar() {
  const announcements = [
    "FREE SHIPPING ON ALL PREPAID ORDERS",
    "FREE COD ON ORDERS ABOVE ₹299",
    "EXTRA 5% OFF ON ALL PREPAID ORDERS",
    "FREE SHILAJIT WORTH ₹599 ON ORDERS ABOVE ₹1399"
  ];

  return (
    <div className="w-full bg-[#045830] text-white text-sm overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex gap-8">
        {announcements.map((announcement, index) => (
          <span key={index} className="inline-block">
            {announcement} • 
          </span>
        ))}
        {announcements.map((announcement, index) => (
          <span key={`repeat-${index}`} className="inline-block">
            {announcement} • 
          </span>
        ))}
      </div>
    </div>
  )
}