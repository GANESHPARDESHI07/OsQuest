function DashboardLayout({ children }) {

  return (

    <div className="grid grid-cols-12 gap-8 mt-6 items-start">

      {children}

    </div>

  );
}

export default DashboardLayout;