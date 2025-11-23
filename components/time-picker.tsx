"use client"

import * as React from "react"
import { Clock } from "lucide-react"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface TimePickerProps {
  hour: number
  minute: number
  onTimeChange: (hour: number, minute: number) => void
}

export function TimePicker({ hour, minute, onTimeChange }: TimePickerProps) {
  const hours = Array.from({ length: 24 }, (_, i) => i)
  const minutes = Array.from({ length: 60 }, (_, i) => i)

  return (
    <div className="space-y-3">
      <Label className="text-white/60 text-sm font-light flex items-center">
        <Clock className="w-4 h-4 mr-2" />
        选择时间
      </Label>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-white/40 text-xs">时</Label>
          <Select
            value={hour.toString()}
            onValueChange={(value) => onTimeChange(parseInt(value), minute)}
          >
            <SelectTrigger className="h-14 text-lg">
              <SelectValue placeholder="时" />
            </SelectTrigger>
            <SelectContent className="max-h-[200px]">
              {hours.map((h) => (
                <SelectItem key={h} value={h.toString()}>
                  {h.toString().padStart(2, '0')} 时
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-white/40 text-xs">分</Label>
          <Select
            value={minute.toString()}
            onValueChange={(value) => onTimeChange(hour, parseInt(value))}
          >
            <SelectTrigger className="h-14 text-lg">
              <SelectValue placeholder="分" />
            </SelectTrigger>
            <SelectContent className="max-h-[200px]">
              {minutes.map((m) => (
                <SelectItem key={m} value={m.toString()}>
                  {m.toString().padStart(2, '0')} 分
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
