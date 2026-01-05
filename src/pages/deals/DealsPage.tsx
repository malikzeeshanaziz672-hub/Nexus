// import React, { useState } from 'react';
// import { Search, Filter, DollarSign, TrendingUp, Users, Calendar } from 'lucide-react';
// import { Card, CardHeader, CardBody } from '../../components/ui/Card';
// import { Input } from '../../components/ui/Input';
// import { Button } from '../../components/ui/Button';
// import { Badge } from '../../components/ui/Badge';
// import { Avatar } from '../../components/ui/Avatar';

// const deals = [
//   {
//     id: 1,
//     startup: {
//       name: 'TechWave AI',
//       logo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
//       industry: 'FinTech'
//     },
//     amount: '$1.5M',
//     equity: '15%',
//     status: 'Due Diligence',
//     stage: 'Series A',
//     lastActivity: '2024-02-15'
//   },
//   {
//     id: 2,
//     startup: {
//       name: 'GreenLife Solutions',
//       logo: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
//       industry: 'CleanTech'
//     },
//     amount: '$2M',
//     equity: '20%',
//     status: 'Term Sheet',
//     stage: 'Seed',
//     lastActivity: '2024-02-10'
//   },
//   {
//     id: 3,
//     startup: {
//       name: 'HealthPulse',
//       logo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
//       industry: 'HealthTech'
//     },
//     amount: '$800K',
//     equity: '12%',
//     status: 'Negotiation',
//     stage: 'Pre-seed',
//     lastActivity: '2024-02-05'
//   }
// ];

// export const DealsPage: React.FC = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedStatus, setSelectedStatus] = useState<string[]>([]);

//   const statuses = ['Due Diligence', 'Term Sheet', 'Negotiation', 'Closed', 'Passed'];

//   const toggleStatus = (status: string) => {
//     setSelectedStatus(prev =>
//       prev.includes(status)
//         ? prev.filter(s => s !== status)
//         : [...prev, status]
//     );
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'Due Diligence':
//         return 'primary';
//       case 'Term Sheet':
//         return 'secondary';
//       case 'Negotiation':
//         return 'accent';
//       case 'Closed':
//         return 'success';
//       case 'Passed':
//         return 'error';
//       default:
//         return 'gray';
//     }
//   };

//   return (
//     <div className="space-y-6 animate-fade-in">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Investment Deals</h1>
//           <p className="text-gray-600">Track and manage your investment pipeline</p>
//         </div>

//         <Button>
//           Add Deal
//         </Button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <Card>
//           <CardBody>
//             <div className="flex items-center">
//               <div className="p-3 bg-primary-100 rounded-lg mr-3">
//                 <DollarSign size={20} className="text-primary-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Total Investment</p>
//                 <p className="text-lg font-semibold text-gray-900">$4.3M</p>
//               </div>
//             </div>
//           </CardBody>
//         </Card>

//         <Card>
//           <CardBody>
//             <div className="flex items-center">
//               <div className="p-3 bg-secondary-100 rounded-lg mr-3">
//                 <TrendingUp size={20} className="text-secondary-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Active Deals</p>
//                 <p className="text-lg font-semibold text-gray-900">8</p>
//               </div>
//             </div>
//           </CardBody>
//         </Card>

//         <Card>
//           <CardBody>
//             <div className="flex items-center">
//               <div className="p-3 bg-accent-100 rounded-lg mr-3">
//                 <Users size={20} className="text-accent-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Portfolio Companies</p>
//                 <p className="text-lg font-semibold text-gray-900">12</p>
//               </div>
//             </div>
//           </CardBody>
//         </Card>

//         <Card>
//           <CardBody>
//             <div className="flex items-center">
//               <div className="p-3 bg-success-100 rounded-lg mr-3">
//                 <Calendar size={20} className="text-success-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-gray-600">Closed This Month</p>
//                 <p className="text-lg font-semibold text-gray-900">2</p>
//               </div>
//             </div>
//           </CardBody>
//         </Card>
//       </div>

//       {/* Filters */}
//       <div className="flex flex-col md:flex-row gap-4">
//         <div className="w-full md:w-2/3">
//           <Input
//             placeholder="Search deals by startup name or industry..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             startAdornment={<Search size={18} />}
//             fullWidth
//           />
//         </div>

//         <div className="w-full md:w-1/3">
//           <div className="flex items-center gap-2">
//             <Filter size={18} className="text-gray-500" />
//             <div className="flex flex-wrap gap-2">
//               {statuses.map(status => (
//                 <Badge
//                   key={status}
//                   variant={selectedStatus.includes(status) ? getStatusColor(status) : 'gray'}
//                   className="cursor-pointer"
//                   onClick={() => toggleStatus(status)}
//                 >
//                   {status}
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Deals table */}
//       <Card>
//         <CardHeader>
//           <h2 className="text-lg font-medium text-gray-900">Active Deals</h2>
//         </CardHeader>
//         <CardBody>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-gray-200">
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Startup
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Amount
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Equity
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Status
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Stage
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Last Activity
//                   </th>
//                   <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {deals.map(deal => (
//                   <tr key={deal.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <Avatar
//                           src={deal.startup.logo}
//                           alt={deal.startup.name}
//                           size="sm"
//                           className="flex-shrink-0"
//                         />
//                         <div className="ml-4">
//                           <div className="text-sm font-medium text-gray-900">
//                             {deal.startup.name}
//                           </div>
//                           <div className="text-sm text-gray-500">
//                             {deal.startup.industry}
//                           </div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{deal.amount}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{deal.equity}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <Badge variant={getStatusColor(deal.status)}>
//                         {deal.status}
//                       </Badge>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{deal.stage}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-500">
//                         {new Date(deal.lastActivity).toLocaleDateString()}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                       <Button variant="outline" size="sm">
//                         View Details
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardBody>
//       </Card>
//     </div>
//   );
// };
import React, { useState, useRef } from "react";
import {
  Search,
  Filter,
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  Paperclip,
} from "lucide-react";
import { Card, CardHeader, CardBody } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";

// Signature pad
import SignaturePad from "react-signature-canvas";

const deals = [
  {
    id: 1,
    startup: {
      name: "TechWave AI",
      logo: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      industry: "FinTech",
    },
    amount: "$1.5M",
    equity: "15%",
    status: "Draft",
    stage: "Series A",
    lastActivity: "2024-02-15",
    document: null,
    signed: false,
  },
  {
    id: 2,
    startup: {
      name: "GreenLife Solutions",
      logo: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
      industry: "CleanTech",
    },
    amount: "$2M",
    equity: "20%",
    status: "In Review",
    stage: "Seed",
    lastActivity: "2024-02-10",
    document: null,
    signed: false,
  },
];

export const DealsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<number | null>(null);
  const sigPadRef = useRef<SignaturePad>(null);

  const statuses = ["Draft", "In Review", "Signed"];

  const toggleStatus = (status: string) => {
    setSelectedStatus((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "primary";
      case "In Review":
        return "secondary";
      case "Signed":
        return "success";
      default:
        return "gray";
    }
  };

  const handleFileUpload = (dealId: number, file: File) => {
    const deal = deals.find((d) => d.id === dealId);
    if (deal) {
      deal.document = file;
      setUploadedFile(file);
      setSelectedDeal(dealId);
    }
  };

  const clearSignature = () => sigPadRef.current?.clear();

  const saveSignature = () => {
    const dataURL = sigPadRef.current
      ?.getTrimmedCanvas()
      .toDataURL("image/png");
    if (selectedDeal !== null && dataURL) {
      const deal = deals.find((d) => d.id === selectedDeal);
      if (deal) {
        deal.signed = true;
        alert(`Document for ${deal.startup.name} signed!`);
        clearSignature();
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Chamber</h1>
          <p className="text-gray-600">
            Upload, preview, and e-sign your deal documents
          </p>
        </div>
        <Button>Add Deal</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-2/3">
          <Input
            placeholder="Search deals by startup name or industry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            startAdornment={<Search size={18} />}
            fullWidth
          />
        </div>

        <div className="w-full md:w-1/3 flex gap-2 flex-wrap items-center">
          <Filter size={18} className="text-gray-500" />
          {statuses.map((status) => (
            <Badge
              key={status}
              variant={
                selectedStatus.includes(status)
                  ? getStatusColor(status)
                  : "gray"
              }
              className="cursor-pointer"
              onClick={() => toggleStatus(status)}
            >
              {status}
            </Badge>
          ))}
        </div>
      </div>

      {/* Deals Table */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-gray-900">Active Deals</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Startup
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Equity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deals.map((deal) => (
                  <tr key={deal.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Avatar
                          src={deal.startup.logo}
                          alt={deal.startup.name}
                          size="sm"
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {deal.startup.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {deal.startup.industry}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {deal.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {deal.equity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getStatusColor(deal.status)}>
                        {deal.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {deal.stage}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {deal.document ? (
                        <a
                          href={URL.createObjectURL(deal.document)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline flex items-center gap-1"
                        >
                          <Paperclip size={16} /> {deal.document.name}
                        </a>
                      ) : (
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            e.target.files &&
                            handleFileUpload(deal.id, e.target.files[0])
                          }
                        />
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      {deal.document && !deal.signed && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedDeal(deal.id)}
                        >
                          Sign Document
                        </Button>
                      )}
                      {deal.signed && <Badge variant="success">Signed</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Signature Pad Modal Mockup */}
          {selectedDeal !== null && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
              <div className="bg-white rounded p-4 w-full max-w-md">
                <h3 className="text-lg font-semibold mb-2">Sign Document</h3>
                <SignaturePad
                  ref={sigPadRef}
                  canvasProps={{
                    className: "border border-gray-300 w-full h-40 rounded",
                  }}
                />
                <div className="flex justify-end gap-2 mt-2">
                  <Button variant="outline" size="sm" onClick={clearSignature}>
                    Clear
                  </Button>
                  <Button size="sm" onClick={saveSignature}>
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedDeal(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};
