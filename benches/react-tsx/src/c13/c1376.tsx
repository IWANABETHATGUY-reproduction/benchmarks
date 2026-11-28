import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4129 } from '../c41/c4129';
import { Component4130 } from '../c41/c4130';
import { Component4131 } from '../c41/c4131';

interface Item1376<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1376 { Compact, Expanded, Hidden }

export interface Component1376Props extends BaseProps {
  label?: string;
  initialMode?: Mode1376;
  children?: ReactNode;
}

function computeItems1376(seed: number, size: number): Item1376[] {
  const items: Item1376[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 308) % 997 });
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

export function Component1376({ id, depth, className, onSelect, label = 'Component 1376', initialMode = Mode1376.Compact }: Component1376Props) {
  const [mode, setMode] = useState<Mode1376>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1376(308, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1376.Compact ? Mode1376.Expanded : Mode1376.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1376.Hidden) return null;

  return (
    <section className={classNames('component-1376', className, mode === Mode1376.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1376.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4129 id={id + '-4129'} depth={depth + 1} onSelect={onSelect} />
        <Component4130 id={id + '-4130'} depth={depth + 1} onSelect={onSelect} />
        <Component4131 id={id + '-4131'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
