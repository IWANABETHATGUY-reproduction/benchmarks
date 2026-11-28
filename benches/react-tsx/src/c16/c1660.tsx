import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4981 } from '../c49/c4981';
import { Component4982 } from '../c49/c4982';
import { Component4983 } from '../c49/c4983';

interface Item1660<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1660 { Compact, Expanded, Hidden }

export interface Component1660Props extends BaseProps {
  label?: string;
  initialMode?: Mode1660;
  children?: ReactNode;
}

function computeItems1660(seed: number, size: number): Item1660[] {
  const items: Item1660[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 950) % 997 });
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

export function Component1660({ id, depth, className, onSelect, label = 'Component 1660', initialMode = Mode1660.Compact }: Component1660Props) {
  const [mode, setMode] = useState<Mode1660>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1660(950, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1660.Compact ? Mode1660.Expanded : Mode1660.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1660.Hidden) return null;

  return (
    <section className={classNames('component-1660', className, mode === Mode1660.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1660.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4981 id={id + '-4981'} depth={depth + 1} onSelect={onSelect} />
        <Component4982 id={id + '-4982'} depth={depth + 1} onSelect={onSelect} />
        <Component4983 id={id + '-4983'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
