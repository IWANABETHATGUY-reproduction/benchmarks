import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4120 } from '../c41/c4120';
import { Component4121 } from '../c41/c4121';
import { Component4122 } from '../c41/c4122';

interface Item1373<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1373 { Compact, Expanded, Hidden }

export interface Component1373Props extends BaseProps {
  label?: string;
  initialMode?: Mode1373;
  children?: ReactNode;
}

function computeItems1373(seed: number, size: number): Item1373[] {
  const items: Item1373[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 716) % 997 });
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

export function Component1373({ id, depth, className, onSelect, label = 'Component 1373', initialMode = Mode1373.Compact }: Component1373Props) {
  const [mode, setMode] = useState<Mode1373>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1373(716, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1373.Compact ? Mode1373.Expanded : Mode1373.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1373.Hidden) return null;

  return (
    <section className={classNames('component-1373', className, mode === Mode1373.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1373.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4120 id={id + '-4120'} depth={depth + 1} onSelect={onSelect} />
        <Component4121 id={id + '-4121'} depth={depth + 1} onSelect={onSelect} />
        <Component4122 id={id + '-4122'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
