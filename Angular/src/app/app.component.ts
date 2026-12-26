import { Component, inject, OnInit } from '@angular/core';
import { DxDataGridModule } from 'devextreme-angular';
import type { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';
import type { ValueChangedEvent } from 'devextreme/ui/lookup';
import type { Customer, Employee } from './types';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [DxDataGridModule],
})
export class AppComponent implements OnInit {
  employees: Employee[] = [];

  customers: Customer[] = [];

  private readonly service = inject(AppService);

  ngOnInit(): void {
    this.employees = this.service.getEmployees();
    this.customers = this.service.getCustomers();
  }

  onEditorPreparing(e: DxDataGridTypes.EditorPreparingEvent<Employee, number>): void {
    if (e.parentType === 'dataRow' && e.dataField === 'CustomerID') {
      e.editorOptions.onValueChanged = (ev: ValueChangedEvent): void => {
        const selectedItem = ev.component.option('selectedItem') as Customer;
        if (!selectedItem || !e.setValue) return;
        e.setValue(selectedItem);
      };
    }
  }

  setCellValue(rowData: Employee, value: Customer): void {
    if (!rowData || !value) return;
    rowData.CustomerID = value.CustomerID;
    rowData.Address = value.Address;
    rowData.Phone = value.Phone;
  }
}
