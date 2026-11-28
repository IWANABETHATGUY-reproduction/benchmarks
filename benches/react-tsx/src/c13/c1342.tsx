import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4027 } from '../c40/c4027';
import { Component4028 } from '../c40/c4028';
import { Component4029 } from '../c40/c4029';

interface Item1342<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1342 { Compact, Expanded, Hidden }

export interface Component1342Props extends BaseProps {
  label?: string;
  initialMode?: Mode1342;
  children?: ReactNode;
}

function computeItems1342(seed: number, size: number): Item1342[] {
  const items: Item1342[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 709) % 997 });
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

export function Component1342({ id, depth, className, onSelect, label = 'Component 1342', initialMode = Mode1342.Compact }: Component1342Props) {
  const [mode, setMode] = useState<Mode1342>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1342(709, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1342.Compact ? Mode1342.Expanded : Mode1342.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1342.Hidden) return null;

  return (
    <section className={classNames('component-1342', className, mode === Mode1342.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1342.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4027 id={id + '-4027'} depth={depth + 1} onSelect={onSelect} />
        <Component4028 id={id + '-4028'} depth={depth + 1} onSelect={onSelect} />
        <Component4029 id={id + '-4029'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
