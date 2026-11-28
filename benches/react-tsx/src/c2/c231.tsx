import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component694 } from '../c6/c694';
import { Component695 } from '../c6/c695';
import { Component696 } from '../c6/c696';

interface Item231<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode231 { Compact, Expanded, Hidden }

export interface Component231Props extends BaseProps {
  label?: string;
  initialMode?: Mode231;
  children?: ReactNode;
}

function computeItems231(seed: number, size: number): Item231[] {
  const items: Item231[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 919) % 997 });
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

export function Component231({ id, depth, className, onSelect, label = 'Component 231', initialMode = Mode231.Compact }: Component231Props) {
  const [mode, setMode] = useState<Mode231>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems231(919, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode231.Compact ? Mode231.Expanded : Mode231.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode231.Hidden) return null;

  return (
    <section className={classNames('component-231', className, mode === Mode231.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode231.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component694 id={id + '-694'} depth={depth + 1} onSelect={onSelect} />
        <Component695 id={id + '-695'} depth={depth + 1} onSelect={onSelect} />
        <Component696 id={id + '-696'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
