import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4975 } from '../c49/c4975';
import { Component4976 } from '../c49/c4976';
import { Component4977 } from '../c49/c4977';

interface Item1658<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1658 { Compact, Expanded, Hidden }

export interface Component1658Props extends BaseProps {
  label?: string;
  initialMode?: Mode1658;
  children?: ReactNode;
}

function computeItems1658(seed: number, size: number): Item1658[] {
  const items: Item1658[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 151) % 997 });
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

export function Component1658({ id, depth, className, onSelect, label = 'Component 1658', initialMode = Mode1658.Compact }: Component1658Props) {
  const [mode, setMode] = useState<Mode1658>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1658(151, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1658.Compact ? Mode1658.Expanded : Mode1658.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1658.Hidden) return null;

  return (
    <section className={classNames('component-1658', className, mode === Mode1658.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1658.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4975 id={id + '-4975'} depth={depth + 1} onSelect={onSelect} />
        <Component4976 id={id + '-4976'} depth={depth + 1} onSelect={onSelect} />
        <Component4977 id={id + '-4977'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
