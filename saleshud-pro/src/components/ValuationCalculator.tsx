import { useState, useMemo, useCallback, memo } from 'react';
import { useStore } from '../store/useStore';
import { Copy } from 'lucide-react';

interface ValuationCalculatorProps {
  onCopy: (text: string) => void;
}

type FormDataType = Record<string, number | boolean | undefined>;

const ValuationCalculatorComponent = ({ onCopy }: ValuationCalculatorProps) => {
  const { valuationConfig } = useStore();
  const [formData, setFormData] = useState<FormDataType>({});

  const estimatedPrice = useMemo(() => {
    let total = valuationConfig.basePrice;
    
    valuationConfig.fields.forEach((field) => {
      const value = formData[field.id];
      if (value === undefined || value === null) return;
      
      if (field.type === 'number' && typeof value === 'number') {
        total += value * field.price;
      } else if (field.type === 'boolean' && value === true) {
        total += field.price;
      } else if (field.type === 'select' && typeof value === 'number') {
        total += value;
      }
    });
    
    return total;
  }, [valuationConfig, formData]);

  const handleInputChange = useCallback((fieldId: string, value: number | boolean) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  }, []);

  const handleNumberInputChange = useCallback((fieldId: string, inputValue: string) => {
    const numValue = parseInt(inputValue, 10);
    if (inputValue === '') {
      setFormData((prev) => ({ ...prev, [fieldId]: undefined }));
    } else if (!isNaN(numValue)) {
      setFormData((prev) => ({ ...prev, [fieldId]: numValue }));
    }
  }, []);

  const generateReport = useCallback(() => {
    const details: string[] = [];
    
    valuationConfig.fields.forEach((field) => {
      const value = formData[field.id];
      if (value === undefined || value === null) return;
      
      if (field.type === 'number' && typeof value === 'number' && value > 0) {
        details.push(`${field.label}: ${value}个`);
      } else if (field.type === 'boolean' && value === true) {
        details.push(field.label);
      } else if (field.type === 'select' && field.options && typeof value === 'number') {
        const option = field.options.find((opt) => opt.value === value);
        if (option) {
          details.push(`${field.label}: ${option.label}`);
        }
      }
    });
    
    const report = `账号预估价格：${estimatedPrice} 元\n${details.length > 0 ? '包含：' + details.join('，') : ''}`;
    onCopy(report);
  }, [valuationConfig, formData, estimatedPrice, onCopy]);

  const getNumberInputValue = useCallback((fieldId: string): string => {
    const value = formData[fieldId];
    return typeof value === 'number' ? value.toString() : '';
  }, [formData]);

  const getBooleanValue = useCallback((fieldId: string): boolean => {
    const value = formData[fieldId];
    return typeof value === 'boolean' ? value : false;
  }, [formData]);

  const getSelectValue = useCallback((fieldId: string): number | '' => {
    const value = formData[fieldId];
    return typeof value === 'number' ? value : '';
  }, [formData]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">账号估价计算器</h2>
      
      <div className="space-y-4">
        {valuationConfig.fields.map((field) => (
          <div key={field.id} className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-2">
              {field.label}
            </label>
            
            {field.type === 'number' && (
              <input
                type="number"
                min="0"
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={getNumberInputValue(field.id)}
                onChange={(e) => handleNumberInputChange(field.id, e.target.value)}
                placeholder="请输入数值"
              />
            )}
            
            {field.type === 'boolean' && (
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={getBooleanValue(field.id)}
                  onChange={(e) => handleInputChange(field.id, e.target.checked)}
                />
                <span className="ml-2 text-gray-600">是</span>
              </label>
            )}
            
            {field.type === 'select' && field.options && (
              <select
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={getSelectValue(field.id)}
                onChange={(e) => handleInputChange(field.id, parseInt(e.target.value))}
              >
                <option value="">请选择</option>
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold text-gray-700">预估价格：</span>
          <span className="text-3xl font-bold text-blue-600">¥{estimatedPrice}</span>
        </div>
        
        <button
          onClick={generateReport}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors"
        >
          <Copy className="w-5 h-5" />
          生成报价单
        </button>
      </div>
    </div>
  );
};

export const ValuationCalculator = memo(ValuationCalculatorComponent);
