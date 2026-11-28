import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1324 } from '../c13/c1324';
import { Component1325 } from '../c13/c1325';
import { Component1326 } from '../c13/c1326';

interface Item441<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode441 { Compact, Expanded, Hidden }

export interface Component441Props extends BaseProps {
  label?: string;
  initialMode?: Mode441;
  children?: ReactNode;
}

function computeItems441(seed: number, size: number): Item441[] {
  const items: Item441[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 360) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component441({ id, depth, className, onSelect, label = 'Component 441', initialMode = Mode441.Compact }: Component441Props) {
  const [mode, setMode] = useState<Mode441>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems441(360, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode441.Compact ? Mode441.Expanded : Mode441.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode441.Hidden) return null;

  return (
    <section className={classNames('component-441', className, mode === Mode441.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode441.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1324 id={id + '-1324'} depth={depth + 1} onSelect={onSelect} />
        <Component1325 id={id + '-1325'} depth={depth + 1} onSelect={onSelect} />
        <Component1326 id={id + '-1326'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
