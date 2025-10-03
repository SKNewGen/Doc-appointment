import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface PersonalDetails {
  name: string;
  age: string;
  gender: string;
  whatsapp: string;
}

interface PersonalDetailsStageProps {
  details: PersonalDetails;
  onChange: (details: PersonalDetails) => void;
}

const genders = [
  { value: "Male", emoji: "👨", color: "bg-blue-50 border-blue-200 hover:bg-blue-100" },
  { value: "Female", emoji: "👩", color: "bg-pink-50 border-pink-200 hover:bg-pink-100" },
  { value: "Other", emoji: "🧑", color: "bg-purple-50 border-purple-200 hover:bg-purple-100" },
];

export default function PersonalDetailsStage({
  details,
  onChange,
}: PersonalDetailsStageProps) {
  const handleChange = (field: keyof PersonalDetails, value: string) => {
    if (field === "whatsapp") {
      const cleaned = value.replace(/\D/g, "");
      if (cleaned.length <= 10) {
        onChange({ ...details, [field]: cleaned });
      }
    } else {
      onChange({ ...details, [field]: value });
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground" data-testid="text-stage-title">
          Personal Details
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          Please provide your information
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={details.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="h-12"
            data-testid="input-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="age" className="text-sm font-medium">
            Age <span className="text-destructive">*</span>
          </Label>
          <Input
            id="age"
            type="number"
            placeholder="Enter your age"
            value={details.age}
            onChange={(e) => handleChange("age", e.target.value)}
            className="h-12"
            data-testid="input-age"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Gender <span className="text-destructive">*</span>
          </Label>
          <div className="grid grid-cols-3 gap-4">
            {genders.map((gender) => (
              <Card
                key={gender.value}
                className={`p-4 cursor-pointer text-center transition-all border-2 ${
                  details.gender === gender.value
                    ? "border-primary bg-primary/5"
                    : gender.color
                }`}
                onClick={() => handleChange("gender", gender.value)}
                data-testid={`card-gender-${gender.value.toLowerCase()}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl">{gender.emoji}</span>
                  <span className="text-sm font-medium text-foreground">
                    {gender.value}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp" className="text-sm font-medium">
            WhatsApp Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="whatsapp"
            type="tel"
            placeholder="10 digit mobile number"
            value={details.whatsapp}
            onChange={(e) => handleChange("whatsapp", e.target.value)}
            className="h-12"
            maxLength={10}
            data-testid="input-whatsapp"
          />
          {details.whatsapp.length > 0 && (
            <p className={`text-xs ${details.whatsapp.length === 10 ? 'text-chart-2' : 'text-muted-foreground'}`}>
              {details.whatsapp.length}/10 digits {details.whatsapp.length === 10 && '✓'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
