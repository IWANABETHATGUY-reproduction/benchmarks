import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1180 } from '../c11/c1180';
import { Component1181 } from '../c11/c1181';
import { Component1182 } from '../c11/c1182';

interface Item393<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode393 { Compact, Expanded, Hidden }

export interface Component393Props extends BaseProps {
  label?: string;
  initialMode?: Mode393;
  children?: ReactNode;
}

function computeItems393(seed: number, size: number): Item393[] {
  const items: Item393[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 979) % 997 });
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

export function Component393({ id, depth, className, onSelect, label = 'Component 393', initialMode = Mode393.Compact }: Component393Props) {
  const [mode, setMode] = useState<Mode393>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems393(979, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode393.Compact ? Mode393.Expanded : Mode393.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode393.Hidden) return null;

  return (
    <section className={classNames('component-393', className, mode === Mode393.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode393.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1180 id={id + '-1180'} depth={depth + 1} onSelect={onSelect} />
        <Component1181 id={id + '-1181'} depth={depth + 1} onSelect={onSelect} />
        <Component1182 id={id + '-1182'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
