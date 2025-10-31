'use client';

import { useFormStatus } from 'react-dom';
import { submitReportAction, type FormState } from '@/app/actions';
import { useActionState, useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Loader2,
  FileVideo,
  FileImage,
  ShieldAlert,
  TriangleAlert,
  Info,
  CircleCheck,
  PartyPopper,
} from 'lucide-react';
import { Badge } from './ui/badge';

const initialState: FormState = {
  message: '',
  status: 'idle',
};

const priorityIcons = {
  CRITICAL: <ShieldAlert className="h-5 w-5 text-red-500" />,
  HIGH: <TriangleAlert className="h-5 w-5 text-orange-500" />,
  MEDIUM: <Info className="h-5 w-5 text-yellow-500" />,
  LOW: <CircleCheck className="h-5 w-5 text-green-500" />,
};

const priorityColors = {
  CRITICAL: 'destructive',
  HIGH: 'default',
  MEDIUM: 'secondary',
  LOW: 'outline',
} as const;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
        </>
      ) : (
        'Submit Report'
      )}
    </Button>
  );
}

export default function ReportForm({ siteId }: { siteId: string }) {
  const [state, formAction] = useActionState(submitReportAction, initialState);
  const [showDialog, setShowDialog] = useState(false);
  const [fileName, setFileName] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'success') {
      setShowDialog(true);
      formRef.current?.reset();
      setFileName('');
    }
    if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <>
      <form ref={formRef} action={formAction} className="space-y-4">
        <input type="hidden" name="siteId" value={siteId} />
        <div className="space-y-2">
          <Label htmlFor="reportText">Report Description</Label>
          <Textarea
            id="reportText"
            name="reportText"
            placeholder="Describe the issue you observed..."
            required
            minLength={10}
            rows={5}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reportFile">Attach File (JPG, MP4)</Label>
          <Input
            id="reportFile"
            name="reportFile"
            type="file"
            accept="image/jpeg, video/mp4"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
          />
           {fileName && (
            <div className="text-sm text-muted-foreground flex items-center gap-2 pt-2">
              {fileName.endsWith('.mp4') ? <FileVideo className="w-4 h-4"/> : <FileImage className="w-4 h-4"/>}
              <span>{fileName}</span>
            </div>
          )}
        </div>
        <SubmitButton />
        {state.status === 'error' && state.message && (
          <p className="text-sm font-medium text-destructive">{state.message}</p>
        )}
      </form>

      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <PartyPopper className="w-6 h-6 text-accent" /> Report Received!
            </AlertDialogTitle>
            <AlertDialogDescription>
              Thank you for your submission. Our team will review it shortly. The
              AI has assigned the following priority:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4 rounded-lg border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Priority Level:</span>
                {state.priority && (
                  <Badge variant={priorityColors[state.priority]} className='flex items-center gap-2'>
                    {priorityIcons[state.priority]}
                    {state.priority}
                  </Badge>
                )}
              </div>
              <div>
                <span className="font-semibold">Justification:</span>
                <p className="text-sm text-muted-foreground mt-1">
                  {state.reason || 'No reason provided.'}
                </p>
              </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-primary hover:bg-primary/90" onClick={() => setShowDialog(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
