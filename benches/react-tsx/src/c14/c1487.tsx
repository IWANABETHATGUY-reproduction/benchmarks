import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4462 } from '../c44/c4462';
import { Component4463 } from '../c44/c4463';
import { Component4464 } from '../c44/c4464';

interface Item1487<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1487 { Compact, Expanded, Hidden }

export interface Component1487Props extends BaseProps {
  label?: string;
  initialMode?: Mode1487;
  children?: ReactNode;
}

function computeItems1487(seed: number, size: number): Item1487[] {
  const items: Item1487[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 501) % 997 });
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

export function Component1487({ id, depth, className, onSelect, label = 'Component 1487', initialMode = Mode1487.Compact }: Component1487Props) {
  const [mode, setMode] = useState<Mode1487>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1487(501, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1487.Compact ? Mode1487.Expanded : Mode1487.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1487.Hidden) return null;

  return (
    <section className={classNames('component-1487', className, mode === Mode1487.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1487.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4462 id={id + '-4462'} depth={depth + 1} onSelect={onSelect} />
        <Component4463 id={id + '-4463'} depth={depth + 1} onSelect={onSelect} />
        <Component4464 id={id + '-4464'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
