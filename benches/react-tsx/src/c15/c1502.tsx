import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4507 } from '../c45/c4507';
import { Component4508 } from '../c45/c4508';
import { Component4509 } from '../c45/c4509';

interface Item1502<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1502 { Compact, Expanded, Hidden }

export interface Component1502Props extends BaseProps {
  label?: string;
  initialMode?: Mode1502;
  children?: ReactNode;
}

function computeItems1502(seed: number, size: number): Item1502[] {
  const items: Item1502[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 926) % 997 });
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

export function Component1502({ id, depth, className, onSelect, label = 'Component 1502', initialMode = Mode1502.Compact }: Component1502Props) {
  const [mode, setMode] = useState<Mode1502>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1502(926, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1502.Compact ? Mode1502.Expanded : Mode1502.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1502.Hidden) return null;

  return (
    <section className={classNames('component-1502', className, mode === Mode1502.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1502.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4507 id={id + '-4507'} depth={depth + 1} onSelect={onSelect} />
        <Component4508 id={id + '-4508'} depth={depth + 1} onSelect={onSelect} />
        <Component4509 id={id + '-4509'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
