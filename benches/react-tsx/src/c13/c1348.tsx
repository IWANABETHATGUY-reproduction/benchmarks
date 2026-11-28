import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4045 } from '../c40/c4045';
import { Component4046 } from '../c40/c4046';
import { Component4047 } from '../c40/c4047';

interface Item1348<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1348 { Compact, Expanded, Hidden }

export interface Component1348Props extends BaseProps {
  label?: string;
  initialMode?: Mode1348;
  children?: ReactNode;
}

function computeItems1348(seed: number, size: number): Item1348[] {
  const items: Item1348[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 907) % 997 });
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

export function Component1348({ id, depth, className, onSelect, label = 'Component 1348', initialMode = Mode1348.Compact }: Component1348Props) {
  const [mode, setMode] = useState<Mode1348>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1348(907, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1348.Compact ? Mode1348.Expanded : Mode1348.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1348.Hidden) return null;

  return (
    <section className={classNames('component-1348', className, mode === Mode1348.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1348.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4045 id={id + '-4045'} depth={depth + 1} onSelect={onSelect} />
        <Component4046 id={id + '-4046'} depth={depth + 1} onSelect={onSelect} />
        <Component4047 id={id + '-4047'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
