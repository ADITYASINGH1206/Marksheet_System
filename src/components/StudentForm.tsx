import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface StudentFormProps {
  onSuccess: () => void;
  editStudent?: any;
  onCancel?: () => void;
}

const StudentForm = ({ onSuccess, editStudent, onCancel }: StudentFormProps) => {
  const [formData, setFormData] = useState({
    name: editStudent?.name || "",
    roll_number: editStudent?.roll_number || "",
    maths_marks: editStudent?.maths_marks?.toString() || "",
    dbms_marks: editStudent?.dbms_marks?.toString() || "",
    os_marks: editStudent?.os_marks?.toString() || "",
    daa_marks: editStudent?.daa_marks?.toString() || "",
    network_marks: editStudent?.network_marks?.toString() || "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const studentData = {
        name: formData.name,
        roll_number: formData.roll_number,
        maths_marks: parseInt(formData.maths_marks) || 0,
        dbms_marks: parseInt(formData.dbms_marks) || 0,
        os_marks: parseInt(formData.os_marks) || 0,
        daa_marks: parseInt(formData.daa_marks) || 0,
        network_marks: parseInt(formData.network_marks) || 0,
      };

      if (editStudent) {
        const { error } = await supabase
          .from("students")
          .update(studentData)
          .eq("id", editStudent.id);

        if (error) throw error;
        toast.success("Student updated successfully!");
      } else {
        const { error } = await supabase.from("students").insert([studentData]);

        if (error) throw error;
        toast.success("Student added successfully!");
      }

      setFormData({
        name: "",
        roll_number: "",
        maths_marks: "",
        dbms_marks: "",
        os_marks: "",
        daa_marks: "",
        network_marks: "",
      });
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{editStudent ? "Edit Student" : "Add New Student"}</CardTitle>
        <CardDescription>
          {editStudent ? "Update student information and marks" : "Enter student details and marks for each subject"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Student Name</Label>
              <Input
                id="name"
                placeholder="Enter student name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roll_number">Roll Number</Label>
              <Input
                id="roll_number"
                placeholder="Enter roll number"
                value={formData.roll_number}
                onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
                required
                disabled={!!editStudent}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maths_marks">Maths (out of 100)</Label>
              <Input
                id="maths_marks"
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={formData.maths_marks}
                onChange={(e) => setFormData({ ...formData, maths_marks: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dbms_marks">DBMS (out of 100)</Label>
              <Input
                id="dbms_marks"
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={formData.dbms_marks}
                onChange={(e) => setFormData({ ...formData, dbms_marks: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="os_marks">OS (out of 100)</Label>
              <Input
                id="os_marks"
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={formData.os_marks}
                onChange={(e) => setFormData({ ...formData, os_marks: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="daa_marks">DAA (out of 100)</Label>
              <Input
                id="daa_marks"
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={formData.daa_marks}
                onChange={(e) => setFormData({ ...formData, daa_marks: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="network_marks">Network (out of 100)</Label>
              <Input
                id="network_marks"
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={formData.network_marks}
                onChange={(e) => setFormData({ ...formData, network_marks: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : editStudent ? "Update Student" : "Add Student"}
            </Button>
            {editStudent && onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default StudentForm;
