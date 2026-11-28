import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4888 } from '../c48/c4888';
import { Component4889 } from '../c48/c4889';
import { Component4890 } from '../c48/c4890';

interface Item1629<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1629 { Compact, Expanded, Hidden }

export interface Component1629Props extends BaseProps {
  label?: string;
  initialMode?: Mode1629;
  children?: ReactNode;
}

function computeItems1629(seed: number, size: number): Item1629[] {
  const items: Item1629[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 714) % 997 });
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

export function Component1629({ id, depth, className, onSelect, label = 'Component 1629', initialMode = Mode1629.Compact }: Component1629Props) {
  const [mode, setMode] = useState<Mode1629>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1629(714, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1629.Compact ? Mode1629.Expanded : Mode1629.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1629.Hidden) return null;

  return (
    <section className={classNames('component-1629', className, mode === Mode1629.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1629.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4888 id={id + '-4888'} depth={depth + 1} onSelect={onSelect} />
        <Component4889 id={id + '-4889'} depth={depth + 1} onSelect={onSelect} />
        <Component4890 id={id + '-4890'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
