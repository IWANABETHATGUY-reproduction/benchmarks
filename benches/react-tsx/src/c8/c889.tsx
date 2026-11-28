import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2668 } from '../c26/c2668';
import { Component2669 } from '../c26/c2669';
import { Component2670 } from '../c26/c2670';

interface Item889<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode889 { Compact, Expanded, Hidden }

export interface Component889Props extends BaseProps {
  label?: string;
  initialMode?: Mode889;
  children?: ReactNode;
}

function computeItems889(seed: number, size: number): Item889[] {
  const items: Item889[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 412) % 997 });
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

export function Component889({ id, depth, className, onSelect, label = 'Component 889', initialMode = Mode889.Compact }: Component889Props) {
  const [mode, setMode] = useState<Mode889>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems889(412, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode889.Compact ? Mode889.Expanded : Mode889.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode889.Hidden) return null;

  return (
    <section className={classNames('component-889', className, mode === Mode889.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode889.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2668 id={id + '-2668'} depth={depth + 1} onSelect={onSelect} />
        <Component2669 id={id + '-2669'} depth={depth + 1} onSelect={onSelect} />
        <Component2670 id={id + '-2670'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
