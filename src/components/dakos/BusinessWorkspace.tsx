import BusinessBrainLibrary from "./BusinessBrainLibrary";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

export default function BusinessWorkspace(_props: Props) {
  return <BusinessBrainLibrary />;
}
