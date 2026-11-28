import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3751 } from '../c37/c3751';
import { Component3752 } from '../c37/c3752';
import { Component3753 } from '../c37/c3753';

interface Item1250<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1250 { Compact, Expanded, Hidden }

export interface Component1250Props extends BaseProps {
  label?: string;
  initialMode?: Mode1250;
  children?: ReactNode;
}

function computeItems1250(seed: number, size: number): Item1250[] {
  const items: Item1250[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 876) % 997 });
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

export function Component1250({ id, depth, className, onSelect, label = 'Component 1250', initialMode = Mode1250.Compact }: Component1250Props) {
  const [mode, setMode] = useState<Mode1250>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1250(876, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1250.Compact ? Mode1250.Expanded : Mode1250.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1250.Hidden) return null;

  return (
    <section className={classNames('component-1250', className, mode === Mode1250.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1250.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3751 id={id + '-3751'} depth={depth + 1} onSelect={onSelect} />
        <Component3752 id={id + '-3752'} depth={depth + 1} onSelect={onSelect} />
        <Component3753 id={id + '-3753'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
