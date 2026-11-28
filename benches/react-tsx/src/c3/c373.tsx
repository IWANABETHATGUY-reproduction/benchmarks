import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1120 } from '../c11/c1120';
import { Component1121 } from '../c11/c1121';
import { Component1122 } from '../c11/c1122';

interface Item373<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode373 { Compact, Expanded, Hidden }

export interface Component373Props extends BaseProps {
  label?: string;
  initialMode?: Mode373;
  children?: ReactNode;
}

function computeItems373(seed: number, size: number): Item373[] {
  const items: Item373[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 340) % 997 });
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

export function Component373({ id, depth, className, onSelect, label = 'Component 373', initialMode = Mode373.Compact }: Component373Props) {
  const [mode, setMode] = useState<Mode373>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems373(340, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode373.Compact ? Mode373.Expanded : Mode373.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode373.Hidden) return null;

  return (
    <section className={classNames('component-373', className, mode === Mode373.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode373.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1120 id={id + '-1120'} depth={depth + 1} onSelect={onSelect} />
        <Component1121 id={id + '-1121'} depth={depth + 1} onSelect={onSelect} />
        <Component1122 id={id + '-1122'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
