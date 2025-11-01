'use client';

import { AlertCircle, ExternalLink } from 'lucide-react';
import Card from './ui/Card';

export default function SetupNotice() {
  const isConfigured = 
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

  if (isConfigured) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-md z-50">
      <Card className="bg-yellow-50 border-2 border-yellow-300">
        <div className="flex items-start">
          <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-2">
              ⚙️ Setup Required
            </h3>
            <p className="text-sm text-yellow-800 mb-3">
              MediAssist needs to be configured with your Supabase credentials to work properly.
            </p>
            <div className="space-y-2 text-sm text-yellow-800">
              <p className="font-medium">Quick Setup:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Create a Supabase account</li>
                <li>Run the SQL schema</li>
                <li>Update <code className="bg-yellow-100 px-1 rounded">.env.local</code></li>
                <li>Restart the server</li>
              </ol>
            </div>
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-yellow-900 font-semibold mt-3 hover:underline"
            >
              Get Started with Supabase
              <ExternalLink className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
}
